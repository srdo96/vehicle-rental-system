import { pool } from "../../config/db";
import { users_services } from "../users/users.service";
import { vehicles_service } from "../vehicles/vehicles.service";

const getDays = (date1: string, date2: string) => {
    const oneDateInMs = 1000 * 60 * 60 * 24;
    const start_date = new Date(date1).getTime();
    const end_date = new Date(date2).getTime();
    return Math.round(Math.abs(start_date - end_date) / oneDateInMs);
};

const create_booking = async (payload: any) => {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;
    console.log(payload);
    const vehicle_Details = await vehicles_service.get_vehicles_by_id(
        vehicle_id
    );
    if (vehicle_Details.rows.length < 1) return null;
    if (vehicle_Details.rows[0].status === "booked")
        throw Error("Vehicle is not available");

    const total_price =
        vehicle_Details.rows[0].daily_rent_price *
        getDays(rent_start_date, rent_end_date);

    const status = "active";
    const res = await pool.query(
        `INSERT INTO booking(customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
        [
            customer_id,
            vehicle_id,
            rent_start_date,
            rent_end_date,
            total_price,
            status,
        ]
    );

    if (res.rowCount === 1) {
        await vehicles_service.update_vehicle_by_id(
            { availability_status: "booked" },
            vehicle_id
        );
    }

    return {
        ...res.rows[0],
        rent_start_date: new Date(
            res.rows[0].rent_start_date
        ).toLocaleDateString("en-CA"),
        rent_end_date: new Date(res.rows[0].rent_end_date).toLocaleDateString(
            "en-CA"
        ),
        vehicle: {
            vehicle_name: vehicle_Details.rows[0].vehicle_name,
            daily_rent_price: vehicle_Details.rows[0].daily_rent_price,
        },
    };
};

const get_all_booking = async (user: any) => {
    const bookingResult = await pool.query(`SELECT * FROM booking`);
    const customerList: any = {};
    const vehicleList: any = {};

    const fetchVehicleAndUpdateVehicleList = async (vehicle_id: string) => {
        const vehicleResult = await vehicles_service.get_vehicles_by_id(
            vehicle_id
        );
        vehicleList[vehicle_id] = vehicleResult.rows[0];
    };

    if (user.role === "admin") {
        for (const booking of bookingResult.rows) {
            if (!customerList[booking.customer_id]) {
                const customerResult = await users_services.get_user_by_id(
                    booking.customer_id
                );
                customerList[booking.customer_id] = customerResult.rows[0];
            }
            const customer = customerList[booking.customer_id];
            booking["customer"] = {
                name: customer.name,
                email: customer.email,
            };
            if (!vehicleList[booking.vehicle_id]) {
                await fetchVehicleAndUpdateVehicleList(booking.vehicle_id);
            }
            // if (!vehicleList[booking.vehicle_id]) {
            //     const vehicleResult = await vehicles_service.get_vehicles_by_id(
            //         booking.vehicle_id
            //     );
            //     vehicleList[booking.vehicle_id] = vehicleResult.rows[0];
            // }

            const vehicle = vehicleList[booking.vehicle_id];
            booking["vehicle"] = {
                vehicle_name: vehicle.vehicle_name,
                registration_number: vehicle.registration_number,
            };
        }
    }
    if (user.role === "customer") {
        console.log("customer");
        const customerBookingList: any[] = [];
        for (const booking of bookingResult.rows) {
            console.log(user.id);
            console.log({ booking });
            if (booking.customer_id === user.id) {
                if (!vehicleList[booking.vehicle_id]) {
                    await fetchVehicleAndUpdateVehicleList(booking.vehicle_id);
                }
                const vehicle = vehicleList[booking.vehicle_id];
                delete booking.customer_id;
                booking["vehicle"] = {
                    vehicle_name: vehicle.vehicle_name,
                    registration_number: vehicle.registration_number,
                    type: vehicle.type,
                };
                customerBookingList.push(booking);
            }
        }
        return customerBookingList;
    }

    return bookingResult.rows;

    // result.rows.filter((bookings) => booking);
};

const get_booking_by_id = async (bookingId: string) => {
    return pool.query(`SELECT * FROM booking WHERE id=$1`, [bookingId]);
};

const update_booking_by_id = async (
    bookingId: string,
    payload: { status: string },
    user: any
) => {
    const bookingStatusUpdate = (status: string, bookingId: string) => {
        return pool.query(
            `UPDATE booking SET status=$1 WHERE id=$2 RETURNING *`,
            [status, bookingId]
        );
    };

    const { status } = payload;
    if (user.role === "customer") {
        const res = await get_booking_by_id(bookingId);
        const { rent_start_date } = res.rows[0];
        const diff = new Date().getTime() - new Date(rent_start_date).getTime();
        console.log(diff);
        if (diff > 0) {
            throw Error("Ride is active can't cancel ride now");
        }
        return await bookingStatusUpdate(status, bookingId);
    }
    if (user.role === "admin") {
        const bookingUpdateRes = await bookingStatusUpdate(status, bookingId);
        if (bookingUpdateRes.rowCount === 1) {
            const vehicleRes = await vehicles_service.update_vehicle_by_id(
                { availability_status: "available" },
                bookingUpdateRes.rows[0].vehicle_id
            );
            bookingUpdateRes.rows[0]["vehicle"] = {
                availability_status: vehicleRes.rows[0].availability_status,
            };
        }
        return bookingUpdateRes;
    }
};

export const bookingService = {
    create_booking,
    get_all_booking,
    get_booking_by_id,
    update_booking_by_id,
};

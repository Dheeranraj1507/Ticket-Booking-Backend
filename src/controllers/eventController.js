import Event from "../models/eventModel.js";

const createEvent = async (req,res,next) => {
    try {
        const {title,description,category,venue,date,time,totalSeats,ticketPrice,image} = req.body;

        if(!title || !description || !category || !venue || !date || !time || !totalSeats || !ticketPrice) {
            res.status(400);
            throw new Error ("Please provide all required fields");
        }

        if(!venue.name || !venue.city || !venue.address){
            res.status(400);
            throw new Error ("Venue name,city and address are required");
        }

        if(new Date(date) < new Date()){
            res.status(400);
            throw new Error ("Event data cannot be in the past");
        }

        if(totalSeats < 1){
            res.status(400);
            throw new error ("Total seats must be at least 1");
        }

        if(ticketPrice < 0){
            res.status(400);
            throw new Error ("Ticket price cannot be negative");
        }

        const event = await Event.create({title,description,category,venue,date,time,totalSeats,ticketPrice,image,createdBy:req.user._id});

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: event
        })
    } catch (error) {
        next(error);
    }
}

const getAllEvents = async (req,res,next) => {
    try {
        const events = await Event.find().populate("createdBy","name email").sort({date:1});

        if(events.length === 0){
            return res.status(200).json({
                success: true,
                count:0,
                message: "No events found",
                data: []
            })
        }

        res.status(200).json({
            success:true,
            count:events.length,
            data:events
        })
    } catch (error) {
        next(error);
    }
}

const getEventById = async (req,res,next) => {
    try {
        
        if(!req.params.id.match(/^[0-9a-fA-F]{24}$/)){
            res.status(400);
            throw new Error("Invalid event id format");
        }

        const event = await Event.findById(req.params.id).populate("createdBy", "name email");

        if(!event){
            res.status(404);
            throw new error("Event not found");
        }

        res.status(200).json({
            success: true,
            data:event
        })
    } catch (error) {
        next(error);
    }
}

const updateEvent = async (req,res,next) => {
    try {
        if(!req.params.id.match(/^[0-9a-fA-F]{24}$/)){
            res.status(200);
            throw new Error("Invalid event id format");
        }

        const event = await Event.findById(req.params.id);

        if(!event){
            res.status(404);
            throw new Error("Event not found");
        }
        
        if(event.status === "cancelled" || event.status === "completed"){
            res.status(400);
            throw new Error(`Cannot update a ${event.status} event`);
        }

        if(req.body.date && new Date(req.body.date) < new Date()){
            res.status(400);
            throw new Error("Event date cannot be in past");
        }

        if(req.body.ticketPrice !== undefined && req.body.ticketPrice < 0){
            res.status(400);
            throw new Error("Ticket price cannot be negative");
        }

        const {totalSeats,availableSeats, ...rest} = req.body;

        Object.assign(event,rest);

        const updatedEvent = await event.save();

        res.status(200).json({
            success: true,
            data: updatedEvent
        })
    } catch (error) {
         next(error);
    }
}

const deleteEvent = async (req,res,next) => {
    try {
        if(!req.params.id.match(/^[0-9a-fA-F]{24}$/)){
            res.status(400);
            throw new Error("Invalid event id format");
        }

        const event = await Event.findById(req.params.id);

        if(!event){
            res.status(404);
            throw new Error("Event not found");
        }

        if(event.status === "ongoing"){
            res.status(400);
            throw new Error("Cannot delete a ongoing event");
        }

        await event.deleteOne();

        res.status(200).json({
            success: true,
            message: "Event deleted successfully"
        })
    } catch (error) {
        next(error);
    }
}

export {createEvent,updateEvent,deleteEvent,getAllEvents,getEventById};
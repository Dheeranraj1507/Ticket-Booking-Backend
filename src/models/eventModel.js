import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    title: {
        type:String,
        required:[true,"Event Title is required"],
        trim:true
    },
    description:{
        type:String,
        required: [true, "Event description is required"],
        trim: true
    },
    category: {
        type:String,
        required: [true, "Event category is required"],
        enum: ["concert","sports","show","other"],
        lowercase: true
    },
    venue: {
        name: {
            type: String,
            required: [true, "Venue name is required"],
            trim: true,
        },
        city: {
            type: String,
            required: [true, "Venue city is required"],
            trim: true,
        },
        address: {
            type: String,
            required: [true, "Venue address is required"],
            trim: true,
        }
    },
    date:{
        type:Date,
        required:[true,"Event date is required"]
    },
    time:{
        type:String,
        required:[true,"Event time is required"]
    },
    totalSeats: {
        type:Number,
        required: [true,"Total seats is required"],
        min: [1,"Total seats must be at least 1"]
    },
    availableSeats:{
        type:Number,
        min: [0,"Available seats cannot be negative"]
    },
    ticketPrice:{
        type:Number,
        required:[true,"Ticket price is required"],
        min: [0,"Ticket price cannot be negative"],
    },
    image:{
        type:String,
        default:"https://static.vecteezy.com/system/resources/thumbnails/041/388/388/small/ai-generated-concert-crowd-enjoying-live-music-event-photo.jpg"
    },
    status:{
        type: String,
        enum: ["upcoming", "ongoing", "cancelled", "completed"],
        default: "upcoming"
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    }
},
    {timestamps:true}
)

eventSchema.pre("save", function(){
     if(this.isNew){
        this.availableSeats = this.totalSeats;
     }
})

const Event = mongoose.model("Event",eventSchema);

export default Event;
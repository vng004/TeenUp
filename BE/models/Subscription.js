import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
    student_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    package_name: {
        type: String,
        required: true,
        unique: true
    },
    start_date: {
        type: Date,
        required: true
    },
    end_date: {
        type: Date,
        required: true
    },
    total_sessions: {
        type: Number,
        required: true
    },
    used_sessions: {
        type: Number,
        default: 0
    }
});

export default mongoose.model('Subscription', subscriptionSchema);

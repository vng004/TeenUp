import mongoose from 'mongoose';

const classRegistrationSchema = new mongoose.Schema({
    class_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class',
        required: true
    },
    student_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    }
});

export default mongoose.model('ClassRegistration', classRegistrationSchema);

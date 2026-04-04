const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  career: {
    type: String,
    required: true
  },
  roadmapPhase: {
    type: Number,
    default: 1
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  dueDate: {
    type: Date,
    required: true
  },
  completedDate: {
    type: Date
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    enum: ['Learning', 'Practice', 'Project', 'Assessment'],
    default: 'Learning'
  },
  estimatedHours: {
    type: Number,
    default: 1
  },
  resources: [{
    title: String,
    url: String,
    type: {
      type: String,
      enum: ['Article', 'Video', 'Course', 'Documentation', 'Tool'],
      default: 'Article'
    }
  }],
  notes: String,
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Index for quick queries
TaskSchema.index({ userId: 1, dueDate: 1 });
TaskSchema.index({ userId: 1, isCompleted: 1 });
TaskSchema.index({ userId: 1, career: 1 });

module.exports = mongoose.model('Task', TaskSchema);

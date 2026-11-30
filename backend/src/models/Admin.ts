import mongoose, { Document, Schema, Types } from "mongoose";

export interface IAdmin extends Document {
  userId: Types.ObjectId;
  fullName: string;
  email: string;
  phone?: string;
  avatar?: string;
  department: string;
  designation: string;
  accessLevel: "super_admin" | "platform_admin" | "moderator";
  permissions: string[];
  isActive: boolean;
  lastActionAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AdminSchema = new Schema<IAdmin>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    avatar: { type: String },
    department: { type: String, default: "PM Internship Operations" },
    designation: { type: String, default: "System Administrator" },
    accessLevel: {
      type: String,
      enum: ["super_admin", "platform_admin", "moderator"],
      default: "platform_admin",
    },
    permissions: {
      type: [String],
      default: [
        "manage_students",
        "manage_companies",
        "manage_internships",
        "run_allocations",
        "view_audit_logs",
      ],
    },
    isActive: { type: Boolean, default: true },
    lastActionAt: { type: Date },
  },
  { timestamps: true }
);

AdminSchema.index({ email: 1 });
AdminSchema.index({ isActive: 1 });

export const Admin = mongoose.model<IAdmin>("Admin", AdminSchema);

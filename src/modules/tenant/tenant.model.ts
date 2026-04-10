import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ITenant extends Document {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  status: 'active' | 'suspended' | 'trial';
  plan: 'free' | 'pro' | 'enterprise';
  ownerId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const tenantSchema = new Schema<ITenant>(
  {
    name:    { type: String, required: true, trim: true },
    slug:    { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    status:  { type: String, enum: ['active', 'suspended', 'trial'], default: 'active' },
    plan:    { type: String, enum: ['free', 'pro', 'enterprise'], default: 'free' },
    ownerId: { type: Schema.Types.ObjectId, ref: 'UserProfile' },
  },
  { timestamps: true },
);

export const TenantModel = mongoose.model<ITenant>('Tenant', tenantSchema);

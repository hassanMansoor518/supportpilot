import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import connectDb from "@/lib/db";
import User from "@/model/user.model";

export async function POST(req: NextRequest) {
  try {
    const { token, password } = await req.json();

    if (!token || typeof token !== "string") {
      return NextResponse.json(
        { message: "Invalid or missing password reset token." },
        { status: 400 }
      );
    }

    if (!password || typeof password !== "string" || password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    await connectDb();

    // Hash the token received from the URL to compare against the hashed token stored in the database
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // Check for user with matching token and unexpired reset window
    const user = await User.findOne({
      resetPasswordToken: { $in: [hashedToken, token] },
      resetPasswordExpire: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json(
        {
          message:
            "Password reset token is invalid or has expired. Please request a new reset link.",
        },
        { status: 400 }
      );
    }

    // Hash the new password securely
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password and clear reset token fields
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    // If user previously signed up via oauth only, allow credentials login now
    if (user.provider && user.provider !== "credentials" && !user.password) {
      user.provider = "credentials";
    }

    await user.save();

    return NextResponse.json(
      {
        message:
          "Your password has been successfully reset. You can now log in with your new password.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { message: "Failed to reset password. Please try again." },
      { status: 500 }
    );
  }
}

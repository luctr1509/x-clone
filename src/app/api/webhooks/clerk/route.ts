import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { prisma } from "@/prisma";

export async function POST(req: Request) {
  const SIGNING_SECRET = process.env.SIGNING_SECRET;

  if (!SIGNING_SECRET) {
    throw new Error(
      "Error: Please add SIGNING_SECRET from Clerk Dashboard to .env or .env.local"
    );
  }

  const wh = new Webhook(SIGNING_SECRET);

  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error: Missing Svix headers", {
      status: 400,
    });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error: Could not verify webhook:", err);
    return new Response("Error: Verification error", {
      status: 400,
    });
  }

  const eventType = evt.type;
  console.log(`Webhook received: ${eventType} for user ${evt.data.id}`); // Add logging

  if (eventType === "user.created") {
    try {
      const { id, username, email_addresses, image_url } = evt.data;
      
      await prisma.user.create({
        data: {
          id,
          username: username || "",
          email: email_addresses[0]?.email_address || "",
          img: image_url || "" 
        },
      });
      console.log(`User ${id} created successfully`);
      return new Response("User created", { status: 200 });
    } catch (err) {
      console.error("Error creating user:", err);
      return new Response("Error: Failed to create a user!", {
        status: 500,
      });
    }
  }

  if (eventType === "user.deleted") {
    try {
      console.log(`Attempting to delete user ${evt.data.id}`);
      
      const existingUser = await prisma.user.findUnique({
        where: { id: evt.data.id }
      });
      
      if (!existingUser) {
        console.log(`User ${evt.data.id} not found in database, skipping deletion`);
        return new Response("User not found in database", { status: 200 });
      }
      
      await prisma.user.delete({ 
        where: { id: evt.data.id } 
      });
      
      console.log(`User ${evt.data.id} deleted successfully`);
      return new Response("User deleted", { status: 200 });
    } catch (err) {
      console.error("Error deleting user:", err);
      return new Response("Error: Failed to delete a user!", {
        status: 500,
      });
    }
  }

  console.log(`Unhandled event type: ${eventType}`);
  return new Response("Webhook received", { status: 200 });
}
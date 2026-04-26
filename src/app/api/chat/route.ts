import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // Simulate network delay for realism
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let reply = "That's an interesting question! Tell me more about what you're working on.";

    const lowercaseMessage = message.toLowerCase();

    // Mock keyword matching
    if (lowercaseMessage.includes("algebra") || lowercaseMessage.includes("math")) {
      reply = "Math is a superpower! If you're working on algebra, remember to always balance both sides of the equation. Do you have a specific problem you're stuck on?";
    } else if (lowercaseMessage.includes("python") || lowercaseMessage.includes("code") || lowercaseMessage.includes("variable")) {
      reply = "Coding is just giving instructions to a computer. In Python, variables are like labeled boxes where we store data. Want to see an example of how to create one?";
    } else if (lowercaseMessage.includes("science") || lowercaseMessage.includes("biology") || lowercaseMessage.includes("cell")) {
      reply = "Biology is fascinating! Did you know the mitochondria is the powerhouse of the cell? Let me know if you want to dive deeper into cellular biology.";
    } else if (lowercaseMessage.includes("hello") || lowercaseMessage.includes("hi")) {
      reply = "Hi there! I'm ready when you are. What STEM topic are we diving into today?";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}

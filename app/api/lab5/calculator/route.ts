import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const operation = params.get("operation") || "add";
  const a = Number(params.get("a"));
  const b = Number(params.get("b"));

  if (
    params.get("a") === null ||
    params.get("b") === null ||
    !Number.isFinite(a) ||
    !Number.isFinite(b)
  ) {
    return NextResponse.json(
      { error: "Invalid numbers" },
      { status: 400 }
    );
  }

  let result: number;

  switch (operation) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      if (b === 0) {
        return NextResponse.json(
          { error: "Cannot divide by zero" },
          { status: 400 }
        );
      }
      result = a / b;
      break;
    default:
      return NextResponse.json(
        { error: "Invalid operation" },
        { status: 400 }
      );
  }

  return NextResponse.json({ a, b, operation, result });
}

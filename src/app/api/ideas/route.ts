// import { db } from "mimesiss/server/db";
// import { ideas } from "mimesiss/server/db/schema";
// import { NextRequest, NextResponse } from "next/server";

// /**
//  * POST /api/ideas
//  * Submit a new project idea
//  * 
//  * Requires Clerk authentication (via middleware)
//  * 
//  * Body:
//  * {
//  *   title: string,
//  *   description: string,
//  *   category: "Networking" | "Web Development" | "Microcontrollers" | "Data Science" | "Mobile" | "AI/ML" | "Security",
//  *   difficulty: "Beginner" | "Intermediate" | "Advanced",
//  *   technologies: string[],
//  *   features: string[],
//  *   learningOutcomes: string[],
//  *   timeEstimate?: string
//  * }
//  * 
//  * Returns:
//  * {
//  *   success: boolean,
//  *   message: string,
//  *   idea?: object
//  * }
//  */
// export async function POST(request: NextRequest) {
//   try {
//     // TODO: Verify Clerk authentication
//     // const userId = auth().userId;
//     // if (!userId) {
//     //   return NextResponse.json(
//     //     { success: false, message: "Unauthorized" },
//     //     { status: 401 }
//     //   );
//     // }

//     const body = await request.json();
//     const { title, description, category, difficulty, technologies, features, learningOutcomes, timeEstimate } = body;

//     // Validation
//     if (!title || !description || !category || !difficulty) {
//       return NextResponse.json(
//         { success: false, message: "Missing required fields" },
//         { status: 400 }
//       );
//     }

//     if (!Array.isArray(technologies) || !Array.isArray(features) || !Array.isArray(learningOutcomes)) {
//       return NextResponse.json(
//         { success: false, message: "Technologies, features, and learning outcomes must be arrays" },
//         { status: 400 }
//       );
//     }

//     // TODO: Replace with actual Clerk userId
//     const userId = "user_placeholder";

//     // Insert idea into database
//     const result = await db
//       .insert(ideas)
//       .values({
//         title,
//         description,
//         category,
//         difficulty,
//         technologies: JSON.stringify(technologies),
//         features: JSON.stringify(features),
//         learningOutcomes: JSON.stringify(learningOutcomes),
//         timeEstimate: timeEstimate || "",
//         userId,
//         status: "pending",
//       })
//       .returning();

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Idea submitted successfully",
//         idea: result[0],
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Error submitting idea:", error);
//     return NextResponse.json(
//       { success: false, message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// /**
//  * GET /api/ideas
//  * Get approved project ideas (public)
//  */
// export async function GET(request: NextRequest) {
//   try {
//     const url = new URL(request.url);
//     const category = url.searchParams.get("category");
//     const status = url.searchParams.get("status") || "approved";

//     // TODO: Build dynamic queries based on filters
//     // For now, return sample structure
//     return NextResponse.json(
//       {
//         success: true,
//         ideas: [],
//         message: "Ideas retrieved successfully",
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("Error retrieving ideas:", error);
//     return NextResponse.json(
//       { success: false, message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

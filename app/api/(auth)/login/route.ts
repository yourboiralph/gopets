import { testPrint } from "@/lib/actions/auth-actions"
import { NextResponse } from "next/server"



export async function POST(req: Request){
    const body = await req.json()
    const username = body.username
    if (!username) {
        return NextResponse.json({
            "error": "No username"
        })
    }

    return testPrint(username)
}
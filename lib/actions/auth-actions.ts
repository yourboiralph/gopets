import { headers } from "next/headers"
import { auth } from "../auth"
import { redirect } from "next/navigation"
import { NextResponse } from "next/server"


export async function testPrint(username: String) {
    return NextResponse.json({
        "message": "Test" , username
    })
}
import { NextResponse } from "next/server";
import puppeteer from "puppeteer";
import AxeBuilder from "axe-core";

export async function POST(req: Request) {
  const { url } = await req.json();

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(url);

  const results = await page.evaluate(async () => {
    // @ts-ignore
    return await new AxeBuilder({}).analyze();
  });

  await browser.close();
  return NextResponse.json(results);
}

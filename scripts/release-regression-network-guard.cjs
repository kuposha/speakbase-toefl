'use strict';
// Reproduction of historical browser tests. Do not send requests to live
// Supabase, AI, analytics, fonts or any third-party origin.
const {chromium}=require('playwright-core');
const launch=chromium.launch.bind(chromium);
function permitted(raw){
 const u=new URL(raw);
 return ['http:','https:'].includes(u.protocol)&&['127.0.0.1','localhost','[::1]'].includes(u.hostname);
}
async function protect(context){
 await context.route('**/*',route=>{
  if(!permitted(route.request().url()))return route.abort();
  return route.continue();
 });
 return context;
}
chromium.launch=async options=>{
 const browser=await launch(options),newContext=browser.newContext.bind(browser);
 browser.newContext=async opts=>protect(await newContext({...opts,serviceWorkers:'block'}));
 browser.newPage=async opts=>{
  const context=await browser.newContext(opts);return context.newPage();
 };
 return browser;
};

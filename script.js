const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
menuBtn.addEventListener("click",()=>navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const email="YOUR_EMAIL@example.com";
document.querySelectorAll('a[href="mailto:YOUR_EMAIL@example.com"]').forEach(a=>a.href=`mailto:${email}`);
document.getElementById("copyEmail").addEventListener("click",async e=>{
  const btn=e.currentTarget;
  try{await navigator.clipboard.writeText(email);btn.textContent="✓ Copied";setTimeout(()=>btn.textContent="▣ Copy email",1600)}
  catch{btn.textContent="Please copy: "+email}
});

const panel=document.getElementById("chatPanel"),launch=document.getElementById("chatLaunch"),messages=document.getElementById("chatMessages"),input=document.getElementById("chatInput");
function toggleChat(show){panel.classList.toggle("open",show);launch.style.display=show?"none":"block";if(show)input.focus()}
launch.addEventListener("click",()=>toggleChat(true));document.getElementById("closeChat").addEventListener("click",()=>toggleChat(false));
function addMessage(role,text){const row=document.createElement("div");row.className=`chat-row ${role}`;const bubble=document.createElement("div");bubble.className="chat-bubble";bubble.textContent=text;row.appendChild(bubble);messages.appendChild(row);messages.scrollTop=messages.scrollHeight}
async function sendChat(text){text=(text||"").trim();if(!text)return;addMessage("user",text);input.value="";const typing=document.createElement("div");typing.className="chat-row assistant";typing.innerHTML='<div class="chat-bubble">Thinking…</div>';messages.appendChild(typing);messages.scrollTop=messages.scrollHeight;
 try{const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text})});const data=await res.json();if(!res.ok)throw new Error(data.error||"Assistant unavailable.");typing.remove();addMessage("assistant",data.reply||"I couldn't prepare a response.");}
 catch(err){typing.remove();addMessage("assistant","The AI assistant is temporarily unavailable. Please contact Nasrullah by email or LinkedIn.");}}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat(input.value)});
document.querySelectorAll(".suggestions button").forEach(btn=>btn.addEventListener("click",()=>sendChat(btn.textContent)));

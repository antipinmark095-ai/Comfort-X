import {world,system} from "@minecraft/server";
import {ActionFormData} from "@minecraft/server-ui";
async function menu(p){
 const r=await new ActionFormData().title("§cComfort X §f1.0").body("Настройки комфорта").button("HUD: "+(p.hasTag("cx_off")?"Выкл":"Вкл")).button("Сортировать инвентарь").button("Закрыть").show(p);
 if(r.canceled)return;
 if(r.selection===0){if(p.hasTag("cx_off")){p.removeTag("cx_off");}else{p.addTag("cx_off");p.onScreenDisplay.setActionBar("");}}
 if(r.selection===1){const c=p.getComponent("minecraft:inventory")?.container;if(!c)return;const items=[];for(let i=9;i<c.size;i++){const s=c.getItem(i);if(s)items.push(s);}items.sort((a,b)=>a.typeId.localeCompare(b.typeId));for(let i=9;i<c.size;i++)c.setItem(i,items[i-9]);p.sendMessage("§aИнвентарь отсортирован");}
}
world.afterEvents.itemUse.subscribe(e=>{if(e.itemStack.typeId==="minecraft:clock"&&e.source.isSneaking)system.run(()=>menu(e.source).catch(console.warn));});
world.afterEvents.playerSpawn.subscribe(e=>{if(e.initialSpawn)e.player.sendMessage("§cComfort X 1.0 §f— присядь и используй часы для меню.");});
system.runInterval(()=>{for(const p of world.getAllPlayers()){if(p.hasTag("cx_off"))continue;const l=p.location;const t=world.getTimeOfDay();const h=Math.floor((t/1000+6)%24);const m=Math.floor((t%1000)*60/1000);const s=p.getComponent("minecraft:inventory")?.container?.getItem(p.selectedSlotIndex);const d=s?.getComponent("minecraft:durability");p.onScreenDisplay.setActionBar("§cCX §f"+[l.x,l.y,l.z].map(Math.floor).join(" / ")+" §7| §f"+h+":"+String(m).padStart(2,"0")+(d?" §7| §f"+(d.maxDurability-d.damage)+"/"+d.maxDurability:""));}},20);

// Paint the hanging luggage tag for each breakfast clue.
function breadboxTag(ctx,world,stage){
 const tag=world.sprites.tag.img;
 if(stage===0){ctx.drawImage(tag,0,0);return}
 const titles=[[],['Find','jam'],['The','baker'],['Ring','bell'],['For','Fox'],['Our','photo']];
 ctx.save();
 ctx.drawImage(tag,0,0);
 ctx.fillStyle='#ffebc9';
 ctx.fillRect(64,19,234,116);
 ctx.fillStyle='#783f1c';ctx.font='bold 50px Caveat';ctx.textAlign='center';ctx.textBaseline='middle';
 const rows=titles[stage]||titles[5];ctx.fillText(rows[0],213,53,125);ctx.fillText(rows[1],213,98,130);
 world.icon(ctx,stage>=4?'pip':world.task[stage].pic,104,77,stage===3?85:93);
 ctx.restore()
}
if(typeof module!=='undefined')module.exports=breadboxTag;

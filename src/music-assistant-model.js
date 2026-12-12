export const MEDIA_FEATURE={PAUSE:1,SEEK:2,VOLUME_SET:4,PREVIOUS:16,NEXT:32,SHUFFLE:32768,REPEAT:262144};
export function musicPlayers(config){
 const values=[config?.entity,...(Array.isArray(config?.players)?config.players:[])];
 return [...new Set(values.filter(value=>typeof value==='string'&&value.startsWith('media_player.')))];
}
export function musicPlayer(hass,entity){
 const state=hass?.states?.[entity],a=state?.attributes||{},features=Number(a.supported_features)||0;
 const duration=Number(a.media_duration),position=Number(a.media_position),updated=Date.parse(a.media_position_updated_at||'');
 return {entity,name:a.friendly_name||entity||'Lettore',state:state?.state||'unavailable',available:!!state&&!['unavailable','unknown'].includes(state.state),playing:state?.state==='playing',title:a.media_title||'',artist:a.media_artist||'',album:a.media_album_name||'',image:a.entity_picture||a.media_image_url||'',duration:Number.isFinite(duration)&&duration>0?duration:0,position:Number.isFinite(position)&&position>=0?position:0,updated:Number.isFinite(updated)?updated:0,volume:Number.isFinite(a.volume_level)?Math.round(a.volume_level*100):null,shuffle:!!a.shuffle,repeat:a.repeat||'off',groupMembers:Array.isArray(a.group_members)?a.group_members:[],features};
}
export function musicPosition(player,now=Date.now()){return Math.min(player.duration||Infinity,Math.max(0,player.position+(player.playing&&player.updated?Math.max(0,(now-player.updated)/1000):0)))}
export function musicTime(seconds){if(!Number.isFinite(seconds))return '0:00';const s=Math.max(0,Math.floor(seconds));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
export function musicQueue(response,entity){const data=response?.response??response;const queue=data?.[entity]??data??{};return {current:queue.current_item||null,next:queue.next_item||null,items:Array.isArray(queue.queue_items)?queue.queue_items:[]}}
export function musicSearch(response){const data=response?.response??response??{};return ['tracks','albums','playlists','artists','radio','audiobooks','podcasts'].flatMap(key=>Array.isArray(data[key])?data[key].map(item=>({...item,kind:key})):[])}
export function musicMedia(item){const media=item?.media_item||item||{},rawImage=media.image||media.image_url||media.metadata?.images?.[0]?.path||'';return {name:media.name||media.title||'Senza titolo',artist:media.artist?.name||media.artist||media.artists?.map?.(a=>a.name).join(', ')||'',uri:media.uri||media.media_id||'',image:typeof rawImage==='string'?rawImage:rawImage?.path||'',kind:item?.kind||media.media_type||'track'}}

import test from 'node:test';
import assert from 'node:assert/strict';
import {musicPlayers,musicPlayer,musicPosition,musicQueue,musicSearch,musicMedia} from '../src/music-assistant-model.js';

test('player state and clock follow Music Assistant entity updates',()=>{
 const hass={states:{'media_player.kitchen':{state:'playing',attributes:{friendly_name:'Kitchen',media_title:'Song',media_duration:210,media_position:35,media_position_updated_at:'2026-12-12T10:00:00Z',volume_level:.42,supported_features:32767}}}};
 const player=musicPlayer(hass,'media_player.kitchen');
 assert.equal(player.title,'Song');assert.equal(player.volume,42);
 assert.equal(musicPosition(player,Date.parse('2026-12-12T10:00:10Z')),45);
 assert.equal(musicPosition(player,Date.parse('2026-12-12T10:10:00Z')),210);
 assert.deepEqual(musicPlayers({entity:'media_player.kitchen',players:['media_player.kitchen','media_player.bedroom','sensor.no']}),['media_player.kitchen','media_player.bedroom']);
});

test('response actions unpack the Home Assistant service wrapper',()=>{
 const queue=musicQueue({response:{'media_player.kitchen':{queue_items:[{media_item:{name:'First',uri:'track://1'}}]}}},'media_player.kitchen');
 assert.equal(musicMedia(queue.items[0]).uri,'track://1');
 const search=musicSearch({response:{tracks:[{name:'Second',uri:'track://2'}],albums:[{name:'Album',uri:'album://1'}]}});
 assert.deepEqual(search.map(item=>item.kind),['tracks','albums']);
});

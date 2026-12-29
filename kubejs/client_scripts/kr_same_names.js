// priority: 0
// [2026-12-26] empty twins: they cannot be made or found, and nothing uses them, but they stood next to the real item under the same name
JEIEvents.hideItems(event => {
	['create:golden_sheet', 'createdeco:zinc_sheet', 'tmted:wheat_flour', 'tmted:milk_bucket', 'quark:backpack', 'quark:hammer', 'farmersdelight:debug_pumpkin_pie',
		'create:copper_backtank_placeable', 'create:netherite_backtank_placeable', 'lootr:lootr_inventory', 'deceasedcraft:building_catalog'].forEach(id => event.hide(id))
	event.hide(/dochi_rpg_maker:database_.*/)
	event.hide(/tinymultiblocklib:.*/)
	event.hide(/immersiveengineering:fake_icon_.*/)
})

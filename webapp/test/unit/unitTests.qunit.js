/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"btp/routingnavigation/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});

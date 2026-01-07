(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Banner_2 = function() {
	this.initialize(img.Banner_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.Banner_3 = function() {
	this.initialize(img.Banner_3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.Banner_4 = function() {
	this.initialize(img.Banner_4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.BG_01 = function() {
	this.initialize(img.BG_01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,338,492);


(lib.bubble01 = function() {
	this.initialize(img.bubble01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,111,111);


(lib.bubble02 = function() {
	this.initialize(img.bubble02);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,111,112);


(lib.bubble03 = function() {
	this.initialize(img.bubble03);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,111,111);


(lib.ctaiqoscom = function() {
	this.initialize(img.ctaiqoscom);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,252,62);


(lib.curiouslatin = function() {
	this.initialize(img.curiouslatin);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,148,46);


(lib.Dev_02 = function() {
	this.initialize(img.Dev_02);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,400,226);


(lib.Electric02 = function() {
	this.initialize(img.Electric02);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,324,33);


(lib.ElectricPurple = function() {
	this.initialize(img.ElectricPurple);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,164,102);


(lib.GWH = function() {
	this.initialize(img.GWH);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,337,79);


(lib.IlumaI = function() {
	this.initialize(img.IlumaI);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,222,53);


(lib.Join02 = function() {
	this.initialize(img.Join02);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,372,43);


(lib.New = function() {
	this.initialize(img.New);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,80,34);


(lib.Note = function() {
	this.initialize(img.Note);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,196,18);


(lib.Shade_1 = function() {
	this.initialize(img.Shade_1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,337,421);


(lib.Triangle = function() {
	this.initialize(img.Triangle);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,231,231);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.sub = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Electric02();
	this.instance.setTransform(-162,-33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.sub, new cjs.Rectangle(-162,-33,324,33), null);


(lib.stageBtn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.2)").s().p("A6KNcIAA63MA0VAAAIAAa3g");
	this.shape.setTransform(-0.5,162.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.stageBtn, new cjs.Rectangle(-168,76.1,335,171.9), null);


(lib.plus = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.2)").s().p("AmaGbQiqirAAjwQAAjvCqirQCripDvAAQDxAACpCpQCrCrgBDvQABDwirCrQipCpjxABQjvgBiripg");
	this.shape.setTransform(0.012,0.0007,0.966,0.966);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.plus, new cjs.Rectangle(-56,-56,112.1,112.1), null);


(lib._new = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.New();
	this.instance.setTransform(-40,-34);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._new, new cjs.Rectangle(-40,-34,80,34), null);


(lib.mcb03 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bubble02();
	this.instance.setTransform(-55.5,-112);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mcb03, new cjs.Rectangle(-55.5,-112,111,112), null);


(lib.mc_triangle = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Triangle();
	this.instance.setTransform(-115.5,-231);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_triangle, new cjs.Rectangle(-115.5,-231,231,231), null);


(lib.mc_b3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bubble03();
	this.instance.setTransform(-55.5,-111);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_b3, new cjs.Rectangle(-55.5,-111,111,111), null);


(lib.mc_b1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bubble01();
	this.instance.setTransform(-55.5,-111);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_b1, new cjs.Rectangle(-55.5,-111,111,111), null);


(lib.join = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Join02();
	this.instance.setTransform(-124.55,-28.8,0.6696,0.6696);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.join, new cjs.Rectangle(-124.5,-28.8,249.1,28.8), null);


(lib.ilumai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.IlumaI();
	this.instance.setTransform(-111,-53);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ilumai, new cjs.Rectangle(-111,-53,222,53), null);


(lib.elect_01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ElectricPurple();
	this.instance.setTransform(-82,-102);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.elect_01, new cjs.Rectangle(-82,-102,164,102), null);


(lib.device_02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Dev_02();
	this.instance.setTransform(-200,-226);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.device_02, new cjs.Rectangle(-200,-226,400,226), null);


(lib.curious = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.curiouslatin();
	this.instance.setTransform(-54.3,-17.7,0.3848,0.3848);

	this.instance_1 = new lib.ctaiqoscom();
	this.instance_1.setTransform(7.7,-14.7,0.1851,0.1851);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.curious, new cjs.Rectangle(-54.3,-17.7,108.69999999999999,17.7), null);


(lib.BG01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BG_01();
	this.instance.setTransform(-169,-492);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.BG01, new cjs.Rectangle(-169,-492,338,492), null);


(lib.back = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FE75E8").s().p("AAxBZIgxhBIgwBBIgqAAIBGhZIhGhYIAqAAIAwBBIAxhBIAqAAIhGBYIBGBZg");
	this.shape.setTransform(-0.0414,-0.0297,0.7813,0.7813);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.498)").s().p("AiSCTQg9g9AAhWQAAhVA9g9QA9g9BVAAQBWAAA9A9QA9A9AABVQAABWg9A9Qg9A9hWAAQhVAAg9g9g");
	this.shape_1.setTransform(-0.0203,-0.0234,0.7813,0.7813);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.back, new cjs.Rectangle(-16.2,-16.2,32.5,32.5), null);


(lib.triangle = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_triangle();
	this.instance.setTransform(0,-115.5,1,1,0,0,0,0,-115.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.0675,scaleY:1.0675},48).to({scaleX:1,scaleY:1},46).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-123.3,-238.8,246.6,246.60000000000002);


(lib.bu03 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_b3();
	this.instance.setTransform(0,-55.5,1,1,0,0,0,0,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.0234,scaleY:1.0234,y:-55.55},39).to({scaleX:1,scaleY:1,y:-55.5},40).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-56.8,-112.3,113.6,113.6);


(lib.bu02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mcb03();
	this.instance.setTransform(0,-56,1,1,0,0,0,0,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.036,scaleY:1.036},36).to({scaleX:1,scaleY:1},38).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-57.5,-114,115,116);


(lib.bu_01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_b1();
	this.instance.setTransform(0,-55.5,1,1,0,0,0,0,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.036,scaleY:1.036},34).to({scaleX:1,scaleY:1},35).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-57.5,-113,115,115);


// stage content:
(lib.Iluma_PopUp = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {idle:64,pop01:120,pop02:145,pop03:170};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [64,119,134,144,159,169,184,194];
	// timeline functions:
	this.frame_64 = function() {
		this.b01.addEventListener("click", function() {
		    this.gotoAndPlay("pop01");
		}.bind(this));
		
		// Button 2: Go to pop02
		this.b02.addEventListener("click", function() {
		    this.gotoAndPlay("pop02");
		}.bind(this));
		
		// Button 3: Go to pop03
		this.b03.addEventListener("click", function() {
		    this.gotoAndPlay("pop03");
		}.bind(this));
		
		// Invisible stage button (opens URL)
		this.stageBtn.addEventListener("click", function() {
		    setTimeout(function() {  //Bypass popup blockers
		        window.open("https://www.iqos.com/id/id/shop/iqos-iluma-i-door-neon-passionate-purple.html ", "_blank");
		    }, 100);
		}.bind(this));
		
		this.stageBtn.alpha = 0.05;
		this.b01.alpha = 0.05;
		this.b02.alpha = 0.05;
		this.b03.alpha = 0.05;
	}
	this.frame_119 = function() {
		this.stop();
	}
	this.frame_134 = function() {
		this.close_btn.addEventListener("click", function() {
		    this.gotoAndPlay("idle");
		}.bind(this));
	}
	this.frame_144 = function() {
		this.stop();
	}
	this.frame_159 = function() {
		this.close_btn.addEventListener("click", function() {
		    this.gotoAndPlay("idle");
		}.bind(this));
	}
	this.frame_169 = function() {
		this.stop();
	}
	this.frame_184 = function() {
		this.close_btn.addEventListener("click", function() {
		    this.gotoAndPlay("idle");
		}.bind(this));
	}
	this.frame_194 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(55).call(this.frame_119).wait(15).call(this.frame_134).wait(10).call(this.frame_144).wait(15).call(this.frame_159).wait(10).call(this.frame_169).wait(15).call(this.frame_184).wait(10).call(this.frame_194).wait(1));

	// Layer_22
	this.close_btn = new lib.back();
	this.close_btn.name = "close_btn";
	this.close_btn.setTransform(296.35,37.4,0.7895,0.7895,0,0,0,0.7,2.7);
	this.close_btn._off = true;

	this.timeline.addTween(cjs.Tween.get(this.close_btn).wait(134).to({_off:false},0).to({_off:true},11).wait(14).to({_off:false},0).to({_off:true},11).wait(14).to({_off:false},0).wait(11));

	// Layer_23
	this.stageBtn = new lib.stageBtn();
	this.stageBtn.name = "stageBtn";
	this.stageBtn.setTransform(159,233.65,1,1.0547);
	this.stageBtn._off = true;

	this.timeline.addTween(cjs.Tween.get(this.stageBtn).wait(64).to({_off:false},0).wait(131));

	// Layer_21 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_120 = new cjs.Graphics().p("AjCDDQhRhRAAhyQAAhyBRhQQBQhRByAAQByAABRBRQBRBQAAByQAAByhRBRQhRBRhyAAQhyAAhQhRg");
	var mask_graphics_121 = new cjs.Graphics().p("AlPFQQiKiMAAjEQAAjECKiKQCLiLDEAAQDEAACMCLQCKCKAADEQAADEiKCMQiMCKjEAAQjEAAiLiKg");
	var mask_graphics_122 = new cjs.Graphics().p("AnaHcQjGjGAAkWQAAkWDGjEQDEjGEWAAQEWAADGDGQDFDEAAEWQAAEWjFDGQjGDFkWAAQkWAAjEjFg");
	var mask_graphics_123 = new cjs.Graphics().p("ApnJoQj/kAAAloQAAlpD/j+QD+j/FpAAQFoAAEAD/QD/D+AAFpQAAFoj/EAQkAD/loAAQlpAAj+j/g");
	var mask_graphics_124 = new cjs.Graphics().p("ArzLzQk5k5AAm6QAAm7E5k4QE4k6G7AAQG7AAE5E6QE5E4AAG7QAAG6k5E5Qk5E6m7ABQm7gBk4k6g");
	var mask_graphics_125 = new cjs.Graphics().p("At/OAQl0l0AAoMQAAoOF0lxQFyl0INAAQIMAAF0F0QF0FxAAIOQAAIMl0F0Ql0F0oMAAQoNAAlyl0g");
	var mask_graphics_126 = new cjs.Graphics().p("AwLQMQmumuAApfQAApfGumrQGsmuJfAAQJeAAGvGuQGtGrAAJfQAAJfmtGuQmvGupeAAQpfAAmsmug");
	var mask_graphics_127 = new cjs.Graphics().p("AyXSYQnonoAAqwQAAqyHonlQHlnoKxAAQKxAAHoHoQHoHlAAKyQAAKwnoHoQnoHoqxAAQqxAAnlnog");
	var mask_graphics_128 = new cjs.Graphics().p("A0kUkQohohAAsDQAAsFIhofQIfohMEAAQMDAAIiIhQIjIfgBMFQABMDojIhQoiIisDABQsEgBofoig");
	var mask_graphics_129 = new cjs.Graphics().p("A2wWxQpcpdAAtVQAAtWJcpYQJZpdNWAAQNVAAJcJdQJdJYAANWQAANVpdJdQpcJctVAAQtWAApZpcg");
	var mask_graphics_130 = new cjs.Graphics().p("A48Y9QqWqWAAuoQAAupKWqRQKTqXOoAAQOnAAKWKXQKXKRAAOpQAAOoqXKWQqWKWunAAQuoAAqTqWg");
	var mask_graphics_131 = new cjs.Graphics().p("A7IbIQrQrQAAv6QAAv6LQrMQLMrQP7gBQP5ABLRLQQLQLMAAP6QAAP6rQLQQrRLSv5AAQv7AArMrSg");
	var mask_graphics_132 = new cjs.Graphics().p("A9UdVQsLsLAAxLQAAxOMLsFQMGsLRMAAQRMAAMLMLQMLMFAAROQAARLsLMLQsLMLxMAAQxMAAsGsLg");
	var mask_graphics_133 = new cjs.Graphics().p("A/gfhQtFtFAAydQAAygNFs/QNAtFSfAAQSdAANFNFQNFM/AASgQAASdtFNFQtFNFydAAQyfAAtAtFg");
	var mask_graphics_134 = new cjs.Graphics().p("EghsAhtQt/t/AAzwQAAzxN/t5QN5t/TxAAQTwAAN/N/QN/N5AATxQAATwt/N/Qt/N/zwAAQzxAAt5t/g");
	var mask_graphics_145 = new cjs.Graphics().p("AjCDDQhRhRAAhyQAAhyBRhQQBQhRByAAQByAABRBRQBRBQAAByQAAByhRBRQhRBRhyAAQhyAAhQhRg");
	var mask_graphics_146 = new cjs.Graphics().p("AlOFPQiLiLgBjEQABjECLiKQCKiMDEAAQDEAACLCMQCMCKAADEQAADEiMCLQiLCMjEAAQjEAAiKiMg");
	var mask_graphics_147 = new cjs.Graphics().p("AnbHcQjFjGAAkWQAAkXDFjEQDEjFEXAAQEWAADFDFQDGDEAAEXQAAEWjGDGQjFDFkWAAQkXAAjEjFg");
	var mask_graphics_148 = new cjs.Graphics().p("ApnJoQj/kAAAloQAAlpD/j+QD+j/FpAAQFoAAEAD/QD/D+AAFpQAAFoj/EAQkAD/loAAQlpAAj+j/g");
	var mask_graphics_149 = new cjs.Graphics().p("ArzL0Qk5k6AAm6QAAm7E5k4QE4k5G7AAQG6AAE6E5QE5E4AAG7QAAG6k5E6Qk6E5m6AAQm7AAk4k5g");
	var mask_graphics_150 = new cjs.Graphics().p("At/OAQl0l0AAoMQAAoOF0lxQFxl0IOAAQIMAAF0F0QF0FxAAIOQAAIMl0F0Ql0F0oMAAQoOAAlxl0g");
	var mask_graphics_151 = new cjs.Graphics().p("AwLQMQmumuAApeQAApgGumrQGrmuJgAAQJeAAGuGuQGuGrAAJgQAAJemuGuQmuGupeAAQpgAAmrmug");
	var mask_graphics_152 = new cjs.Graphics().p("AyXSYQnonoAAqwQAAqyHonlQHlnoKxAAQKxAAHoHoQHoHlAAKyQAAKwnoHoQnoHoqxAAQqxAAnlnog");
	var mask_graphics_153 = new cjs.Graphics().p("A0jUkQojoiAAsDQAAsEIjoeQIeojMEAAQMDAAIiIjQIjIeAAMEQAAMDojIiQoiIjsDAAQsEAAoeojg");
	var mask_graphics_154 = new cjs.Graphics().p("A2vWxQpdpdAAtVQAAtWJdpZQJYpcNWAAQNVAAJdJcQJcJZAANWQAANVpcJdQpdJctVAAQtWAApYpcg");
	var mask_graphics_155 = new cjs.Graphics().p("A48Y9QqWqXAAunQAAupKWqSQKTqWOoAAQOnAAKXKWQKWKSAAOpQAAOnqWKXQqXKWunAAQuoAAqTqWg");
	var mask_graphics_156 = new cjs.Graphics().p("A7IbJQrRrRAAv5QAAv7LRrMQLNrQP6AAQP5AALRLQQLQLMAAP7QAAP5rQLRQrRLQv5AAQv6AArNrQg");
	var mask_graphics_157 = new cjs.Graphics().p("A9UdVQsKsLgBxLQABxNMKsGQMGsLRNAAQRLAAMLMLQMKMGAARNQAARLsKMLQsLMLxLAAQxNAAsGsLg");
	var mask_graphics_158 = new cjs.Graphics().p("A/hfhQtEtFAAyeQAAyfNEs/QNBtFSeAAQSeAANFNFQNFM/AASfQAASetFNFQtFNFyeAAQyeAAtBtFg");
	var mask_graphics_159 = new cjs.Graphics().p("EghsAhtQt/t/AAzwQAAzxN/t5QN5t/TxAAQTwAAN/N/QN/N5AATxQAATwt/N/Qt/N/zwAAQzxAAt5t/g");
	var mask_graphics_170 = new cjs.Graphics().p("AjCDDQhRhRAAhyQAAhyBRhQQBQhRByAAQByAABRBRQBRBQAAByQAAByhRBRQhRBRhyAAQhyAAhQhRg");
	var mask_graphics_171 = new cjs.Graphics().p("AlOFQQiMiMAAjEQAAjECMiKQCKiMDEABQDEgBCLCMQCMCKAADEQAADEiMCMQiLCKjEAAQjEAAiKiKg");
	var mask_graphics_172 = new cjs.Graphics().p("AnbHbQjFjFAAkWQAAkXDFjEQDEjFEXAAQEWAADFDFQDGDEAAEXQAAEWjGDFQjFDGkWAAQkXAAjEjGg");
	var mask_graphics_173 = new cjs.Graphics().p("ApmJoQkAkAAAloQAAlpEAj9QD9kAFpAAQFpAAD/EAQD/D9AAFpQAAFoj/EAQj/D/lpAAQlpAAj9j/g");
	var mask_graphics_174 = new cjs.Graphics().p("AryL0Qk6k6gBm6QABm8E6k3QE3k5G7AAQG6AAE6E5QE6E3AAG8QAAG6k6E6Qk6E5m6AAQm7AAk3k5g");
	var mask_graphics_175 = new cjs.Graphics().p("At/OAQl0l0AAoMQAAoOF0lxQFxl0IOAAQIMAAF0F0QF0FxAAIOQAAIMl0F0Ql0F0oMAAQoOAAlxl0g");
	var mask_graphics_176 = new cjs.Graphics().p("AwLQMQmumuAApeQAApgGumsQGrmtJfAAQJfAAGuGtQGuGsAAJgQAAJemuGuQmuGupfAAQpfAAmrmug");
	var mask_graphics_177 = new cjs.Graphics().p("AyXSYQnonoAAqwQAAqyHonlQHlnoKxAAQKxAAHoHoQHoHlAAKyQAAKwnoHoQnoHoqxAAQqxAAnlnog");
	var mask_graphics_178 = new cjs.Graphics().p("A0kUlQohojgBsDQABsDIhofQIfojMEAAQMDAAIjIjQIhIfAAMDQAAMDohIjQojIhsDAAQsEAAofohg");
	var mask_graphics_179 = new cjs.Graphics().p("A2vWwQpdpcAAtVQAAtWJdpZQJYpcNWAAQNVAAJdJcQJcJZAANWQAANVpcJcQpdJdtVAAQtWAApYpdg");
	var mask_graphics_180 = new cjs.Graphics().p("A48Y8QqWqVAAuoQAAupKWqRQKTqXOoAAQOnAAKXKXQKWKRAAOpQAAOoqWKVQqXKXunAAQuoAAqTqXg");
	var mask_graphics_181 = new cjs.Graphics().p("A7IbJQrRrRAAv5QAAv7LRrMQLMrRP7AAQP5AALQLRQLRLMAAP7QAAP5rRLRQrQLQv5AAQv7AArMrQg");
	var mask_graphics_182 = new cjs.Graphics().p("A9UdVQsLsLAAxLQAAxNMLsGQMGsLRNAAQRLAAMLMLQMLMGAARNQAARLsLMLQsLMLxLAAQxNAAsGsLg");
	var mask_graphics_183 = new cjs.Graphics().p("A/gfhQtFtFAAydQAAygNFs/QM/tFSfAAQSeAANFNFQNFM/AASgQAASdtFNFQtFNFyeAAQyfAAs/tFg");
	var mask_graphics_184 = new cjs.Graphics().p("EghsAhtQt/t/AAzwQAAzxN/t5QN5t/TxAAQTwAAN/N/QN/N5AATxQAATwt/N/Qt/N/zwAAQzxAAt5t/g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(120).to({graphics:mask_graphics_120,x:68.875,y:206.425}).wait(1).to({graphics:mask_graphics_121,x:75.5,y:208.6}).wait(1).to({graphics:mask_graphics_122,x:82.125,y:210.775}).wait(1).to({graphics:mask_graphics_123,x:88.775,y:212.95}).wait(1).to({graphics:mask_graphics_124,x:95.4,y:215.15}).wait(1).to({graphics:mask_graphics_125,x:102.025,y:217.325}).wait(1).to({graphics:mask_graphics_126,x:108.65,y:219.5}).wait(1).to({graphics:mask_graphics_127,x:115.325,y:221.675}).wait(1).to({graphics:mask_graphics_128,x:121.95,y:223.85}).wait(1).to({graphics:mask_graphics_129,x:128.575,y:226.025}).wait(1).to({graphics:mask_graphics_130,x:135.2,y:228.2}).wait(1).to({graphics:mask_graphics_131,x:141.825,y:230.4}).wait(1).to({graphics:mask_graphics_132,x:148.475,y:232.575}).wait(1).to({graphics:mask_graphics_133,x:155.1,y:234.75}).wait(1).to({graphics:mask_graphics_134,x:161.725,y:236.925}).wait(11).to({graphics:mask_graphics_145,x:240.975,y:279.625}).wait(1).to({graphics:mask_graphics_146,x:235.3,y:276.575}).wait(1).to({graphics:mask_graphics_147,x:229.65,y:273.525}).wait(1).to({graphics:mask_graphics_148,x:224,y:270.475}).wait(1).to({graphics:mask_graphics_149,x:218.325,y:267.425}).wait(1).to({graphics:mask_graphics_150,x:212.675,y:264.375}).wait(1).to({graphics:mask_graphics_151,x:207,y:261.325}).wait(1).to({graphics:mask_graphics_152,x:201.375,y:258.275}).wait(1).to({graphics:mask_graphics_153,x:195.7,y:255.225}).wait(1).to({graphics:mask_graphics_154,x:190.025,y:252.175}).wait(1).to({graphics:mask_graphics_155,x:184.375,y:249.125}).wait(1).to({graphics:mask_graphics_156,x:178.7,y:246.075}).wait(1).to({graphics:mask_graphics_157,x:173.05,y:243.025}).wait(1).to({graphics:mask_graphics_158,x:167.4,y:239.975}).wait(1).to({graphics:mask_graphics_159,x:161.725,y:236.925}).wait(11).to({graphics:mask_graphics_170,x:257.675,y:176.125}).wait(1).to({graphics:mask_graphics_171,x:250.8,y:180.45}).wait(1).to({graphics:mask_graphics_172,x:243.975,y:184.825}).wait(1).to({graphics:mask_graphics_173,x:237.1,y:189.15}).wait(1).to({graphics:mask_graphics_174,x:230.25,y:193.5}).wait(1).to({graphics:mask_graphics_175,x:223.425,y:197.825}).wait(1).to({graphics:mask_graphics_176,x:216.55,y:202.2}).wait(1).to({graphics:mask_graphics_177,x:209.725,y:206.525}).wait(1).to({graphics:mask_graphics_178,x:202.85,y:210.85}).wait(1).to({graphics:mask_graphics_179,x:195.975,y:215.225}).wait(1).to({graphics:mask_graphics_180,x:189.15,y:219.55}).wait(1).to({graphics:mask_graphics_181,x:182.3,y:223.9}).wait(1).to({graphics:mask_graphics_182,x:175.425,y:228.225}).wait(1).to({graphics:mask_graphics_183,x:168.6,y:232.6}).wait(1).to({graphics:mask_graphics_184,x:161.725,y:236.925}).wait(11));

	// Layer_20
	this.instance = new lib.Banner_2();

	this.instance_1 = new lib.Banner_3();

	this.instance_2 = new lib.Banner_4();

	var maskedShapeInstanceList = [this.instance,this.instance_1,this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},120).to({state:[{t:this.instance_1}]},25).to({state:[{t:this.instance_2}]},25).wait(25));

	// Layer_1
	this.instance_3 = new lib._new();
	this.instance_3.setTransform(-37.85,27.9,1,1,0,0,0,0,-17);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(4).to({_off:false},0).to({x:37.2},15).to({_off:true},101).wait(75));

	// Layer_18
	this.b03 = new lib.plus();
	this.b03.name = "b03";
	this.b03.setTransform(257.6,176.15,0.4926,0.4926);

	this.b02 = new lib.plus();
	this.b02.name = "b02";
	this.b02.setTransform(241,279.95,0.4926,0.4926);

	this.b01 = new lib.plus();
	this.b01.name = "b01";
	this.b01.setTransform(68.85,206.45,0.4926,0.4926);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.b01},{t:this.b02},{t:this.b03}]},64).to({state:[]},56).wait(75));

	// Layer_17
	this.instance_4 = new lib.bu03();
	this.instance_4.setTransform(241.85,170.9,0.2568,0.2568,0,0,0,0,-55.3);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(53).to({_off:false},0).to({regX:10.1,regY:-55.4,scaleX:0.4974,scaleY:0.4974,x:262.65,y:176.2,alpha:1},11).wait(131));

	// Layer_16
	this.instance_5 = new lib.bu02();
	this.instance_5.setTransform(227.65,264.45,0.2568,0.2568,0,0,0,0.2,-55.9);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(53).to({_off:false},0).to({regX:0,regY:-56,scaleX:0.4974,scaleY:0.4974,x:241,y:279.85,alpha:1},11).wait(131));

	// Layer_15
	this.instance_6 = new lib.bu_01();
	this.instance_6.setTransform(87.5,224.05,0.2476,0.2476,0,0,0,0,-55.4);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(53).to({_off:false},0).to({scaleX:0.4974,scaleY:0.4974,x:69.05,y:206.6,alpha:1},11).wait(131));

	// Layer_2
	this.instance_7 = new lib.GWH();
	this.instance_7.setTransform(-9,408);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(195));

	// Layer_14
	this.instance_8 = new lib.curious();
	this.instance_8.setTransform(265.65,392.1,1,1,0,0,0,0,-8.8);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(64).to({_off:false},0).to({x:256.5,y:391.75,alpha:1},10).wait(121));

	// Layer_13
	this.instance_9 = new lib.Note();
	this.instance_9.setTransform(11,384,0.9194,0.9194);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(64).to({_off:false},0).wait(131));

	// Layer_12
	this.instance_10 = new lib.join();
	this.instance_10.setTransform(159.55,363.45,0.7882,0.7882,0,0,0,0,-14.3);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(59).to({_off:false},0).to({regY:-14.4,scaleX:1,scaleY:1,y:363.4,alpha:1},15).wait(121));

	// Layer_3
	this.instance_11 = new lib.sub();
	this.instance_11.setTransform(160,333.85,0.5932,0.5932,0,0,0,0,-29.5);
	this.instance_11.alpha = 0;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(53).to({_off:false},0).to({regY:-29.4,scaleX:0.8667,scaleY:0.8667,y:324.4,alpha:1},16).wait(126));

	// Layer_6
	this.instance_12 = new lib.device_02();
	this.instance_12.setTransform(160,237.85,0.3348,0.3348,-31.704,0,0,0,-113);
	this.instance_12.alpha = 0;
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(24).to({_off:false},0).to({scaleX:1,scaleY:1,rotation:0,x:162.2,y:232.9,alpha:1},15).wait(156));

	// Layer_4
	this.instance_13 = new lib.elect_01();
	this.instance_13.setTransform(160,118.6,0.8116,0.8116,0,0,0,0,-51);
	this.instance_13.alpha = 0;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(43).to({_off:false},0).to({scaleX:1,scaleY:1,x:162.2,y:106.9,alpha:1},16).wait(136));

	// Layer_5
	this.instance_14 = new lib.ilumai();
	this.instance_14.setTransform(160,72.5,1.3365,1.3365,0,0,0,0,-26.5);
	this.instance_14.alpha = 0;
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(33).to({_off:false},0).to({scaleX:1,scaleY:1,x:162.2,y:59.4,alpha:1},16).wait(146));

	// Layer_7
	this.instance_15 = new lib.triangle();
	this.instance_15.setTransform(160,223.5,0.3099,0.3099,0,0,0,0,-115.5);
	this.instance_15.alpha = 0;
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(9).to({_off:false},0).to({scaleX:1,scaleY:1,rotation:360,x:161.7,y:230.4,alpha:1},30).wait(156));

	// Layer_8
	this.instance_16 = new lib.Shade_1();
	this.instance_16.setTransform(-9,-8);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(195));

	// Layer_9 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_0 = new cjs.Graphics().p("EgZNAmUIAAhKMAybAAAIAABKgEgZNAkKIAAhKMAybAAAIAABKgEgZNAiAIAAhKMAybAAAIAABKgA5Nf2IAAhKMAybAAAIAABKgA5NdsIAAhKMAybAAAIAABKgA5NbiIAAhKMAybAAAIAABKgA5NZYIAAhKMAybAAAIAABKgA5NXOIAAhKMAybAAAIAABKgA5NVEIAAhKMAybAAAIAABKgA5NS6IAAhKMAybAAAIAABKgA5NQwIAAhKMAybAAAIAABKgA5NOmIAAhKMAybAAAIAABKgA5NMcIAAhKMAybAAAIAABKgA5NKSIAAhKMAybAAAIAABKgA5NIIIAAhKMAybAAAIAABKgA5NF+IAAhKMAybAAAIAABKgA5ND0IAAhKMAybAAAIAABKgA5NBqIAAhKMAybAAAIAABKgA5NgfIAAhKMAybAAAIAABKgA5NipIAAhKMAybAAAIAABKgA5NkzIAAhKMAybAAAIAABKgA5Nm9IAAhKMAybAAAIAABKgA5NpHIAAhKMAybAAAIAABKgA5NrRIAAhKMAybAAAIAABKgA5NtbIAAhKMAybAAAIAABKgA5NvlIAAhKMAybAAAIAABKgA5NxvIAAhKMAybAAAIAABKgA5Nz5IAAhKMAybAAAIAABKgA5N2DIAAhKMAybAAAIAABKgA5N4NIAAhKMAybAAAIAABKgA5N6XIAAhKMAybAAAIAABKgA5N8hIAAhKMAybAAAIAABKgA5N+rIAAhKMAybAAAIAABKgEgZNgg1IAAhKMAybAAAIAABKgEgZNgi/IAAhKMAybAAAIAABKgEgZNglJIAAhKMAybAAAIAABKg");
	var mask_1_graphics_1 = new cjs.Graphics().p("EgaGAmEIAAhJMA0NAAAIAABJgEgaGAkZIAAhKMA0NAAAIAABKgEgaGAitIAAhJMA0NAAAIAABJgA6GfmIAAhJMA0NAAAIAABJgA6Gd7IAAhKMA0NAAAIAABKgA6GcPIAAhJMA0NAAAIAABJgA6GZnIAAhKMA0NAAAIAABKgA6GW/IAAhKMA0NAAAIAABKgA6GVTIAAhJMA0NAAAIAABJgA6GTnIAAhJMA0NAAAIAABJgA6GQ/IAAhKMA0NAAAIAABKgA6GOlIAAhJMA0NAAAIAABJgA6GM6IAAhJMA0NAAAIAABJgA6GKhIAAhKMA0NAAAIAABKgA6GH5IAAhKMA0NAAAIAABKgA6GGNIAAhKMA0NAAAIAABKgA6GEiIAAhKMA0NAAAIAABKgA6GB5IAAhJMA0NAAAIAABJgA6GgvIAAhJMA0NAAAIAABJgA6GiaIAAhKMA0NAAAIAABKgA6GkGIAAhJMA0NAAAIAABJgA6GmuIAAhKMA0NAAAIAABKgA6GpHIAAhKMA0NAAAIAABKgA6GqyIAAhKMA0NAAAIAABKgA6GtMIAAhKMA0NAAAIAABKgA6Gv0IAAhKMA0NAAAIAABKgA6GxgIAAhJMA0NAAAIAABJgA6GzLIAAhKMA0NAAAIAABKgA6G10IAAhKMA0NAAAIAABKgA6G4OIAAhJMA0NAAAIAABJgA6G55IAAhJMA0NAAAIAABJgA6G8SIAAhKMA0NAAAIAABKgA6G+6IAAhKMA0NAAAIAABKgEgaGggmIAAhKMA0NAAAIAABKgEgaGgiRIAAhKMA0NAAAIAABKgEgaGgk6IAAhJMA0NAAAIAABJg");
	var mask_1_graphics_2 = new cjs.Graphics().p("Ega/Al1IAAhKMA1/AAAIAABKgEga/AkpIAAhKMA1/AAAIAABKgEga/AjcIAAhKMA1/AAAIAABKgA6/fXIAAhKMA1/AAAIAABKgA6/eLIAAhKMA1/AAAIAABKgA6/c+IAAhKMA1/AAAIAABKgA6/Z2IAAhJMA1/AAAIAABJgA6/WvIAAhJMA1/AAAIAABJgA6/ViIAAhJMA1/AAAIAABJgA6/UWIAAhJMA1/AAAIAABJgA6/RPIAAhKMA1/AAAIAABKgA6/OmIAAhJMA1/AAAIAABJgA6/NZIAAhKMA1/AAAIAABKgA6/KxIAAhKMA1/AAAIAABKgA6/HpIAAhKMA1/AAAIAABKgA6/GcIAAhJMA1/AAAIAABJgA6/FQIAAhKMA1/AAAIAABKgA6/CIIAAhJMA1/AAAIAABJgA6/g+IAAhKMA1/AAAIAABKgA6/iKIAAhKMA1/AAAIAABKgA6/jXIAAhKMA1/AAAIAABKgA6/mfIAAhJMA1/AAAIAABJgA6/pHIAAhKMA1/AAAIAABKgA6/qUIAAhJMA1/AAAIAABJgA6/s9IAAhJMA1/AAAIAABJgA6/wEIAAhJMA1/AAAIAABJgA6/xRIAAhJMA1/AAAIAABJgA6/ydIAAhJMA1/AAAIAABJgA6/1kIAAhKMA1/AAAIAABKgA6/4NIAAhJMA1/AAAIAABJgA6/5aIAAhKMA1/AAAIAABKgA6/8CIAAhKMA1/AAAIAABKgA6//KIAAhKMA1/AAAIAABKgEga/ggXIAAhJMA1/AAAIAABJgEga/ghjIAAhKMA1/AAAIAABKgEga/gkrIAAhJMA1/AAAIAABJg");
	var mask_1_graphics_3 = new cjs.Graphics().p("Egb4AlmIAAimMA3yAAAIAACmgA74fIIAAimMA3yAAAIAACmgA74aGIAAhKMA3yAAAIAABKgA74WgIAAimMA3yAAAIAACmgA74ReIAAhKMA3yAAAIAABKgA74OmIAAh4MA3yAAAIAAB4gA74LAIAAhKMA3yAAAIAABKgA74HaIAAimMA3yAAAIAACmgA74CYIAAhKMA3yAAAIAABKgA74hNIAAimMA3yAAAIAACmgA74mPIAAhKMA3yAAAIAABKgA74pHIAAh4MA3yAAAIAAB4gA74stIAAhKMA3yAAAIAABKgA74wTIAAimMA3yAAAIAACmgA741VIAAhKMA3yAAAIAABKgA744NIAAh4MA3yAAAIAAB4gA747zIAAhKMA3yAAAIAABKgA74/ZIAAimMA3yAAAIAACmgEgb4gkbIAAhKMA3yAAAIAABKg");
	var mask_1_graphics_4 = new cjs.Graphics().p("EgcxAlWIAAhoMA5kAAAIAABogA8xe4IAAhoMA5kAAAIAABogA8xaVIAAhKMA5kAAAIAABKgA8xWRIAAhpMA5kAAAIAABpgA8xRtIAAhKMA5kAAAIAABKgA8xOlIAAhYMA5kAAAIAABYgA8xLPIAAhKMA5kAAAIAABKgA8xHKIAAhoMA5kAAAIAABogA8xCnIAAhJMA5kAAAIAABJgA8xhcIAAhpMA5kAAAIAABpgA8xmAIAAhKMA5kAAAIAABKgA8xpIIAAhYMA5kAAAIAABYgA8xseIAAhKMA5kAAAIAABKgA8xwiIAAhpMA5kAAAIAABpgA8x1GIAAhKMA5kAAAIAABKgA8x4OIAAhYMA5kAAAIAABYgA8x7kIAAhKMA5kAAAIAABKgA8x/pIAAhoMA5kAAAIAABogEgcxgkMIAAhJMA5kAAAIAABJg");
	var mask_1_graphics_5 = new cjs.Graphics().p("EgdrAlWIAAhoMA7XAAAIAABogA9re4IAAhoMA7XAAAIAABogA9raVIAAhKMA7XAAAIAABKgA9rWRIAAhpMA7XAAAIAABpgA9rRtIAAhKMA7XAAAIAABKgA9rOlIAAhYMA7XAAAIAABYgA9rLPIAAhKMA7XAAAIAABKgA9rHKIAAhoMA7XAAAIAABogA9rCnIAAhJMA7XAAAIAABJgA9rhcIAAhpMA7XAAAIAABpgA9rmAIAAhKMA7XAAAIAABKgA9rpIIAAhYMA7XAAAIAABYgA9rseIAAhKMA7XAAAIAABKgA9rwiIAAhpMA7XAAAIAABpgA9r1GIAAhKMA7XAAAIAABKgA9r4OIAAhYMA7XAAAIAABYgA9r7kIAAhKMA7XAAAIAABKgA9r/pIAAhoMA7XAAAIAABogEgdrgkMIAAhJMA7XAAAIAABJg");
	var mask_1_graphics_6 = new cjs.Graphics().p("EgekAlmIAAimMA9JAAAIAACmgA+kfIIAAimMA9JAAAIAACmgA+kaGIAAhKMA9JAAAIAABKgA+kWgIAAimMA9JAAAIAACmgA+kReIAAhKMA9JAAAIAABKgA+kOmIAAh4MA9JAAAIAAB4gA+kLAIAAhKMA9JAAAIAABKgA+kHaIAAimMA9JAAAIAACmgA+kCYIAAhKMA9JAAAIAABKgA+khNIAAimMA9JAAAIAACmgA+kmPIAAhKMA9JAAAIAABKgA+kpHIAAh4MA9JAAAIAAB4gA+kstIAAhKMA9JAAAIAABKgA+kwTIAAimMA9JAAAIAACmgA+k1VIAAhKMA9JAAAIAABKgA+k4NIAAh4MA9JAAAIAAB4gA+k7zIAAhKMA9JAAAIAABKgA+k/ZIAAimMA9JAAAIAACmgEgekgkbIAAhKMA9JAAAIAABKg");
	var mask_1_graphics_7 = new cjs.Graphics().p("EgfdAl1IAAhKMA+7AAAIAABKgEgfdAkpIAAhKMA+7AAAIAABKgEgfdAjcIAAhKMA+7AAAIAABKgA/dfXIAAhKMA+7AAAIAABKgA/deLIAAhKMA+7AAAIAABKgA/dc+IAAhKMA+7AAAIAABKgA/dZ2IAAhJMA+7AAAIAABJgA/dWvIAAhJMA+7AAAIAABJgA/dViIAAhJMA+7AAAIAABJgA/dUWIAAhJMA+7AAAIAABJgA/dRPIAAhKMA+7AAAIAABKgA/dOmIAAhJMA+7AAAIAABJgA/dNZIAAhKMA+7AAAIAABKgA/dKxIAAhKMA+7AAAIAABKgA/dHpIAAhKMA+7AAAIAABKgA/dGcIAAhJMA+7AAAIAABJgA/dFQIAAhKMA+7AAAIAABKgA/dCIIAAhJMA+7AAAIAABJgA/dg+IAAhKMA+7AAAIAABKgA/diKIAAhKMA+7AAAIAABKgA/djXIAAhKMA+7AAAIAABKgA/dmfIAAhJMA+7AAAIAABJgA/dpHIAAhKMA+7AAAIAABKgA/dqUIAAhJMA+7AAAIAABJgA/ds9IAAhJMA+7AAAIAABJgA/dwEIAAhJMA+7AAAIAABJgA/dxRIAAhJMA+7AAAIAABJgA/dydIAAhJMA+7AAAIAABJgA/d1kIAAhKMA+7AAAIAABKgA/d4NIAAhJMA+7AAAIAABJgA/d5aIAAhKMA+7AAAIAABKgA/d8CIAAhKMA+7AAAIAABKgA/d/KIAAhKMA+7AAAIAABKgEgfdggXIAAhJMA+7AAAIAABJgEgfdghjIAAhKMA+7AAAIAABKgEgfdgkrIAAhJMA+7AAAIAABJg");
	var mask_1_graphics_8 = new cjs.Graphics().p("EggWAmEIAAhJMBAtAAAIAABJgEggWAkZIAAhKMBAtAAAIAABKgEggWAitIAAhJMBAtAAAIAABJgEggWAfmIAAhJMBAtAAAIAABJgEggWAd7IAAhKMBAtAAAIAABKgEggWAcPIAAhJMBAtAAAIAABJgEggWAZnIAAhKMBAtAAAIAABKgEggWAW/IAAhKMBAtAAAIAABKgEggWAVTIAAhJMBAtAAAIAABJgEggWATnIAAhJMBAtAAAIAABJgEggWAQ/IAAhKMBAtAAAIAABKgEggWAOlIAAhJMBAtAAAIAABJgEggWAM6IAAhJMBAtAAAIAABJgEggWAKhIAAhKMBAtAAAIAABKgEggWAH5IAAhKMBAtAAAIAABKgEggWAGNIAAhKMBAtAAAIAABKgEggWAEiIAAhKMBAtAAAIAABKgEggWAB5IAAhJMBAtAAAIAABJgEggWgAvIAAhJMBAtAAAIAABJgEggWgCaIAAhKMBAtAAAIAABKgEggWgEGIAAhJMBAtAAAIAABJgEggWgGuIAAhKMBAtAAAIAABKgEggWgJHIAAhKMBAtAAAIAABKgEggWgKyIAAhKMBAtAAAIAABKgEggWgNMIAAhKMBAtAAAIAABKgEggWgP0IAAhKMBAtAAAIAABKgEggWgRgIAAhJMBAtAAAIAABJgEggWgTLIAAhKMBAtAAAIAABKgEggWgV0IAAhKMBAtAAAIAABKgEggWgYOIAAhJMBAtAAAIAABJgEggWgZ5IAAhJMBAtAAAIAABJgEggWgcSIAAhKMBAtAAAIAABKgEggWge6IAAhKMBAtAAAIAABKgEggWggmIAAhKMBAtAAAIAABKgEggWgiRIAAhKMBAtAAAIAABKgEggWgk6IAAhJMBAtAAAIAABJg");
	var mask_1_graphics_9 = new cjs.Graphics().p("EghPAmUIAAhKMBCfAAAIAABKgEghPAkKIAAhKMBCfAAAIAABKgEghPAiAIAAhKMBCfAAAIAABKgEghPAf2IAAhKMBCfAAAIAABKgEghPAdsIAAhKMBCfAAAIAABKgEghPAbiIAAhKMBCfAAAIAABKgEghPAZYIAAhKMBCfAAAIAABKgEghPAXOIAAhKMBCfAAAIAABKgEghPAVEIAAhKMBCfAAAIAABKgEghPAS6IAAhKMBCfAAAIAABKgEghPAQwIAAhKMBCfAAAIAABKgEghPAOmIAAhKMBCfAAAIAABKgEghPAMcIAAhKMBCfAAAIAABKgEghPAKSIAAhKMBCfAAAIAABKgEghPAIIIAAhKMBCfAAAIAABKgEghPAF+IAAhKMBCfAAAIAABKgEghPAD0IAAhKMBCfAAAIAABKgEghPABqIAAhKMBCfAAAIAABKgEghPgAfIAAhKMBCfAAAIAABKgEghPgCpIAAhKMBCfAAAIAABKgEghPgEzIAAhKMBCfAAAIAABKgEghPgG9IAAhKMBCfAAAIAABKgEghPgJHIAAhKMBCfAAAIAABKgEghPgLRIAAhKMBCfAAAIAABKgEghPgNbIAAhKMBCfAAAIAABKgEghPgPlIAAhKMBCfAAAIAABKgEghPgRvIAAhKMBCfAAAIAABKgEghPgT5IAAhKMBCfAAAIAABKgEghPgWDIAAhKMBCfAAAIAABKgEghPgYNIAAhKMBCfAAAIAABKgEghPgaXIAAhKMBCfAAAIAABKgEghPgchIAAhKMBCfAAAIAABKgEghPgerIAAhKMBCfAAAIAABKgEghPgg1IAAhKMBCfAAAIAABKgEghPgi/IAAhKMBCfAAAIAABKgEghPglJIAAhKMBCfAAAIAABKg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:mask_1_graphics_0,x:160.0227,y:240.025}).wait(1).to({graphics:mask_1_graphics_1,x:160.025,y:238.5}).wait(1).to({graphics:mask_1_graphics_2,x:160.025,y:236.95}).wait(1).to({graphics:mask_1_graphics_3,x:160,y:235.425}).wait(1).to({graphics:mask_1_graphics_4,x:160,y:233.9}).wait(1).to({graphics:mask_1_graphics_5,x:160.025,y:233.9}).wait(1).to({graphics:mask_1_graphics_6,x:160.025,y:235.425}).wait(1).to({graphics:mask_1_graphics_7,x:160,y:236.95}).wait(1).to({graphics:mask_1_graphics_8,x:160,y:238.5}).wait(1).to({graphics:mask_1_graphics_9,x:160.0072,y:240.025}).wait(1).to({graphics:null,x:0,y:0}).wait(185));

	// Layer_10
	this.instance_17 = new lib.BG_01();
	this.instance_17.setTransform(-9,-6);

	var maskedShapeInstanceList = [this.instance_17];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_17).to({_off:true},10).wait(185));

	// Layer_11
	this.instance_18 = new lib.BG01();
	this.instance_18.setTransform(160,240,0.9284,1,0,0,0,0,-246);
	this.instance_18.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).to({scaleX:1,alpha:1},10).wait(185));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(82.2,232,280,263.2);
// library properties:
lib.properties = {
	id: '792DEA4AA29763498265448EE6E0D254',
	width: 320,
	height: 480,
	fps: 24,
	color: "#BB4ACA",
	opacity: 1.00,
	manifest: [
		{src:"images/Banner_2.jpg", id:"Banner_2"},
		{src:"images/Banner_3.jpg", id:"Banner_3"},
		{src:"images/Banner_4.jpg", id:"Banner_4"},
		{src:"images/BG_01.png", id:"BG_01"},
		{src:"images/bubble01.png", id:"bubble01"},
		{src:"images/bubble02.png", id:"bubble02"},
		{src:"images/bubble03.png", id:"bubble03"},
		{src:"images/ctaiqoscom.png", id:"ctaiqoscom"},
		{src:"images/curiouslatin.png", id:"curiouslatin"},
		{src:"images/Dev_02.png", id:"Dev_02"},
		{src:"images/Electric02.png", id:"Electric02"},
		{src:"images/ElectricPurple.png", id:"ElectricPurple"},
		{src:"images/GWH.png", id:"GWH"},
		{src:"images/IlumaI.png", id:"IlumaI"},
		{src:"images/Join02.png", id:"Join02"},
		{src:"images/New.png", id:"New"},
		{src:"images/Note.png", id:"Note"},
		{src:"images/Shade_1.png", id:"Shade_1"},
		{src:"images/Triangle.png", id:"Triangle"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['792DEA4AA29763498265448EE6E0D254'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
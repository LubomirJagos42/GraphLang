/**
 *  @author LuboJ
 *  @description Arduino tone() - Generates square wave of given frequency [Hz] on pin, optional duration [ms] (without it tone plays until noTone()).
 *  C++: tone(pin, frequency, duration)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @param {uint} frequency - input port
 *  @param {unsigned long} duration - input port (optional)
 */
HwArduino.IO.Advanced.tone = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Advanced.tone",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // pin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 20.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("pin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).";
        // frequency
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("frequency");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "uint";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Frequency in Hz, min 31 Hz on AVR.";
        // duration
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("duration");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Length in milliseconds.";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 80.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 80.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("errorOut");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to errorIn of node which must run after this one.";

        this.persistPorts=false;
    },

    createShapeElement : function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,12L20,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,24L20,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,36L20,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,48L20,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,48L100,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M30,24L36,24L44,17L44,41L36,34L30,34Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M50,23L53,29L50,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M56,19L60,29L56,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M62,16L67,29L62,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Advanced');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Advanced","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'tone');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"tone","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

   applyAlpha: function()
   {
   },

   layerGet: function(name, attributes)
   {
      if(this.svgNodes===null) return null;

      var result=null;
      this.svgNodes.some(function(shape){
         if(shape.data("name")===name){
            result=shape;
         }
         return result!==null;
      });

      return result;
   },

   layerAttr: function(name, attributes)
   {
     if(this.svgNodes===null) return;

     this.svgNodes.forEach(function(shape){
             if(shape.data("name")===name){
                  shape.attr(attributes);
             }
     });
   },

   layerShow: function(name, flag, duration)
   {
      if(this.svgNodes===null) return;

      if(duration){
        this.svgNodes.forEach(function(node){
            if(node.data("name")===name){
                if(flag){
                    node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                }
                else{
                    node.animate({ opacity : 0 }, duration, function () { this.hide() });
                }
            }
        });
      }
      else{
          this.svgNodes.forEach(function(node){
              if(node.data("name")===name){
                   if(flag){node.show();}
                   else{node.hide();}
               }
           });
      }
   },

    getParameterSettings: function()
    {
        return [];
    },

    /**
     * @method
     */
    addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },

    /**
     * @method
     * Return an objects with all important attributes for XML or JSON serialization
     *
     * @returns {Object}
     */
    getPersistentAttributes : function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },

    /**
     * @method
     * Read all attributes from the serialized properties and transfer them into the shape.
     *
     * @param {Object} memento
     * @returns
     */
    setPersistentAttributes : function(memento)
    {
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //size from init(), older schematics stored different sizes which would stretch current shape
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],

    docString: "<b>tone(pin, frequency, duration)</b> - HwArduino.IO.Advanced.tone<br/>Generates square wave of given frequency [Hz] on pin, optional duration [ms] (without it tone plays until noTone()).<ul><li><i>pin</i> - Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).</li><li><i>frequency</i> - Frequency in Hz, min 31 Hz on AVR.</li><li><i>duration</i> - Length in milliseconds. Optional.</li></ul><i>Tip:</i> Passive buzzer or 8 ohm speaker with 100 ohm resistor between pin and GND. Only one tone at a time, it disturbs PWM on pins 3 and 11 (Uno).<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin", "frequency", "duration"],
    arduinoOptionalInputs: ["duration"],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "tone({pin}, {frequency}, {duration})", "requires": ["duration"]}, {"code": "tone({pin}, {frequency})", "requires": []}],
    arduinoPythonTemplates: null,

    /**
     * @description C++ translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.arduinoTranslate("cpp");
    },

    /**
     * @description Python translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.arduinoTranslate("python");
    },

});

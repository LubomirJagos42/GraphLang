/**
 *  @author LuboJ
 *  @description Arduino pulseInLong() - Same as pulseIn() but works with interrupts and is better for long pulses, uses micros().
 *  C++: pulseInLong(pin, value, timeout)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @param {int} value - input port
 *  @param {unsigned long} timeout - input port (optional)
 *  @returns {unsigned long} duration - output port
 */
HwArduino.IO.Advanced.pulseInLong = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Advanced.pulseInLong",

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
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "HIGH or LOW (PinState selector).";
        // timeout
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("timeout");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Microseconds to wait for pulse start.";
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
        // duration
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("duration");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.docString = "Pulse length in microseconds, 0 on timeout.";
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
        shape = this.canvas.paper.path('M80,12L100,12');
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

        // Line
        shape = this.canvas.paper.path('M27,38L31,38L31,20L69,20L69,38L72,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M34,29L66,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M38,26L34,29L38,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M62,26L66,29L62,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'long');
        shape.attr({"x":50,"y":36,"text-anchor":"middle","text":"long","font-size":8,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Advanced');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Advanced","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'pulseInLong');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"pulseInLong","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>pulseInLong(pin, value, timeout)</b> - HwArduino.IO.Advanced.pulseInLong<br/>Same as pulseIn() but works with interrupts and is better for long pulses, uses micros().<ul><li><i>pin</i> - Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).</li><li><i>value</i> - HIGH or LOW (PinState selector).</li><li><i>timeout</i> - Microseconds to wait for pulse start. Optional.</li><li><i>duration</i> - Pulse length in microseconds, 0 on timeout.</li></ul><i>Tip:</i> Interrupts must be enabled, not suitable for very short pulses (< 10 us).<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin", "value", "timeout"],
    arduinoOptionalInputs: ["timeout"],
    arduinoOutput: "duration",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "pulseInLong({pin}, {value}, {timeout})", "requires": ["timeout"]}, {"code": "pulseInLong({pin}, {value})", "requires": []}],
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

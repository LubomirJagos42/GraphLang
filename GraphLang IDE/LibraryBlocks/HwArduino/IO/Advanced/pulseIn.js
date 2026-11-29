/**
 *  @author LuboJ
 *  @description Arduino pulseIn() - Measures length of pulse (HIGH or LOW) on pin in microseconds, 0 when timeout [us] (default 1 s) elapsed.
 *  C++: pulseIn(pin, value, timeout)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @param {int} value - input port
 *  @param {unsigned long} timeout - input port (optional)
 *  @returns {unsigned long} duration - output port
 */
HwArduino.IO.Advanced.pulseIn = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Advanced.pulseIn",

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
        port.userData.docString = "HIGH or LOW, type of pulse to measure (PinState selector).";
        // timeout
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("timeout");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Microseconds to wait for pulse start, default 1000000.";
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
        shape = this.canvas.paper.path('M27,38L35,38L35,20L65,20L65,38L72,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M38,29L62,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M42,26L38,29L42,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M58,26L62,29L58,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Advanced');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Advanced","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'pulseIn');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"pulseIn","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>pulseIn(pin, value, timeout)</b> - HwArduino.IO.Advanced.pulseIn<br/>Measures length of pulse (HIGH or LOW) on pin in microseconds, 0 when timeout [us] (default 1 s) elapsed.<ul><li><i>pin</i> - Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).</li><li><i>value</i> - HIGH or LOW, type of pulse to measure (PinState selector).</li><li><i>timeout</i> - Microseconds to wait for pulse start, default 1000000. Optional.</li><li><i>duration</i> - Pulse length in microseconds, 0 on timeout.</li></ul><i>Tip:</i> Ultrasonic sensor: distance cm = duration / 58.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin", "value", "timeout"],
    arduinoOptionalInputs: ["timeout"],
    arduinoOutput: "duration",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "pulseIn({pin}, {value}, {timeout})", "requires": ["timeout"]}, {"code": "pulseIn({pin}, {value})", "requires": []}],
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

/**
 *  @author LuboJ
 *  @description Arduino digitalRead() - Reads value from digital pin, returns HIGH or LOW.
 *  C++: digitalRead(pin)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @returns {int} value - output port
 */
HwArduino.IO.Digital.digitalRead = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Digital.digitalRead",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // pin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("pin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // value
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "HIGH (1) or LOW (0).";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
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
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M27,38L33,38L33,20L45,20L45,38L52,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M56,29L72,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,25L72,29L68,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Digital');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Digital","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'read');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"read","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>digitalRead(pin)</b> - HwArduino.IO.Digital.digitalRead<br/>Reads value from digital pin, returns HIGH or LOW.<ul><li><i>pin</i> - Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).</li><li><i>value</i> - HIGH (1) or LOW (0).</li></ul><i>Tip:</i> Unconnected (floating) input reads random values, use INPUT_PULLUP or external 10k resistor.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin"],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "digitalRead({pin})", "requires": []}],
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

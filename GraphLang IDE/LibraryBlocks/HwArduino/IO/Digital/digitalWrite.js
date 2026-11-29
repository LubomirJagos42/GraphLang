/**
 *  @author LuboJ
 *  @description Arduino digitalWrite() - Writes HIGH or LOW value to digital pin (see HwArduino.IO.Constants.PinState).
 *  C++: digitalWrite(pin, value)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @param {int} value - input port
 */
HwArduino.IO.Digital.digitalWrite = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Digital.digitalWrite",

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
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "HIGH or LOW (PinState selector), also 1/0 or bool.";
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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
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
        shape = this.canvas.paper.path('M27,29L41,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M37,25L41,29L37,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M45,38L51,38L51,20L63,20L63,38L72,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Digital');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Digital","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'write');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"write","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>digitalWrite(pin, value)</b> - HwArduino.IO.Digital.digitalWrite<br/>Writes HIGH or LOW value to digital pin (see HwArduino.IO.Constants.PinState).<ul><li><i>pin</i> - Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).</li><li><i>value</i> - HIGH or LOW (PinState selector), also 1/0 or bool.</li></ul><i>Tip:</i> Pin must be OUTPUT (pinMode). LED: pin -> 220 ohm resistor -> LED anode, cathode -> GND.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin", "value"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "digitalWrite({pin}, {value})", "requires": []}],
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

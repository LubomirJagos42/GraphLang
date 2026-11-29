/**
 *  @author LuboJ
 *  @description Arduino analogWrite() - Writes analog value (PWM duty cycle 0..255, DAC on boards with DAC) to pin.
 *  C++: analogWrite(pin, value)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @param {int} value - input port
 */
HwArduino.IO.Analog.analogWrite = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Analog.analogWrite",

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
        port.userData.docString = "PWM pin (marked ~, Uno: 3, 5, 6, 9, 10, 11).";
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Duty cycle 0 (always off) .. 255 (always on).";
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
        shape = this.canvas.paper.path('M27,29L39,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M35,25L39,29L35,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M43,38L43,20L47,20L47,38L54,38L54,20L62,20L62,38L66,38L66,20L72,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Analog');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Analog","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>analogWrite(pin, value)</b> - HwArduino.IO.Analog.analogWrite<br/>Writes analog value (PWM duty cycle 0..255, DAC on boards with DAC) to pin.<ul><li><i>pin</i> - PWM pin (marked ~, Uno: 3, 5, 6, 9, 10, 11).</li><li><i>value</i> - Duty cycle 0 (always off) .. 255 (always on).</li></ul><i>Tip:</i> No pinMode needed. Use LED with 220 ohm resistor on PWM pin to see brightness.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin", "value"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "analogWrite({pin}, {value})", "requires": []}],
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

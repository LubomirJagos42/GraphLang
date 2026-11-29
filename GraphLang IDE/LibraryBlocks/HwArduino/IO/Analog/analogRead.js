/**
 *  @author LuboJ
 *  @description Arduino analogRead() - Reads value from analog pin (ADC), 0..1023 for 10 bit resolution on AVR boards.
 *  C++: analogRead(pin)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @returns {int} value - output port
 */
HwArduino.IO.Analog.analogRead = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Analog.analogRead",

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
        port.userData.docString = "Analog pin A0..A7 (ArduinoAnalogPin selector).";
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
        port.userData.docString = "0..1023 on AVR (10 bit), 0V..reference voltage.";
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
        shape = this.canvas.paper.path('M27,29L30,22L33,19L36,22L40,29L43,36L46,39L49,36L53,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M57,29L72,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,25L72,29L68,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Analog');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Analog","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>analogRead(pin)</b> - HwArduino.IO.Analog.analogRead<br/>Reads value from analog pin (ADC), 0..1023 for 10 bit resolution on AVR boards.<ul><li><i>pin</i> - Analog pin A0..A7 (ArduinoAnalogPin selector).</li><li><i>value</i> - 0..1023 on AVR (10 bit), 0V..reference voltage.</li></ul><i>Tip:</i> Potentiometer: outer legs to 5V and GND, middle leg (wiper) to A0.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin"],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "analogRead({pin})", "requires": []}],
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

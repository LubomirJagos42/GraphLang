/**
 *  @author LuboJ
 *  @description Arduino shiftIn() - Shifts in byte one bit at a time from dataPin with clock pulse on clockPin, bitOrder MSBFIRST or LSBFIRST.
 *  C++: shiftIn(dataPin, clockPin, bitOrder)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} dataPin - input port
 *  @param {int} clockPin - input port
 *  @param {int} bitOrder - input port
 *  @returns {int} value - output port
 */
HwArduino.IO.Advanced.shiftIn = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Advanced.shiftIn",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // dataPin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 20.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("dataPin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pin connected to serial data input of shift register (74HC595 DS).";
        // clockPin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("clockPin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pin toggled for every bit (74HC595 SH_CP / clock).";
        // bitOrder
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bitOrder");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "MSBFIRST or LSBFIRST (BitOrder selector).";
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
        // value
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Received byte 0..255.";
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
        shape = this.canvas.paper.path('M27,28L40,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M36,24L40,28L36,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M43,21L52,21L52,35L43,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":47.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M53,21L62,21L62,35L53,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":57.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M63,21L72,21L72,35L63,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":67.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Advanced');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Advanced","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'shiftIn');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"shiftIn","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>shiftIn(dataPin, clockPin, bitOrder)</b> - HwArduino.IO.Advanced.shiftIn<br/>Shifts in byte one bit at a time from dataPin with clock pulse on clockPin, bitOrder MSBFIRST or LSBFIRST.<ul><li><i>dataPin</i> - Pin connected to serial data input of shift register (74HC595 DS).</li><li><i>clockPin</i> - Pin toggled for every bit (74HC595 SH_CP / clock).</li><li><i>bitOrder</i> - MSBFIRST or LSBFIRST (BitOrder selector).</li><li><i>value</i> - Received byte 0..255.</li></ul><i>Tip:</i> 74HC165: pulse load pin before shiftIn.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["dataPin", "clockPin", "bitOrder"],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "shiftIn({dataPin}, {clockPin}, {bitOrder})", "requires": []}],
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

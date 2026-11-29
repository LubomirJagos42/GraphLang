/**
 *  @author LuboJ
 *  @description Arduino read() - Reads first byte of incoming serial data, -1 if no data available.
 *  C++: Serial.read()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {int} value - output port
 */
HwArduino.Serial.read = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.read",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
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
        port.userData.docString = "Received byte 0..255 or -1 when nothing received.";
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

        // Rectangle
        shape = this.canvas.paper.path('M28,17L72,17L72,41L28,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'rx');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"rx","font-size":12,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>read()</b> - HwArduino.Serial.read<br/>Reads first byte of incoming serial data, -1 if no data available.<ul><li><i>value</i> - Received byte 0..255 or -1 when nothing received.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.read()", "requires": []}],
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

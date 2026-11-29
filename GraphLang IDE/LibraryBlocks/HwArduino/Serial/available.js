/**
 *  @author LuboJ
 *  @description Arduino available() - Returns number of bytes available for reading from serial port.
 *  C++: Serial.available()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {int} count - output port
 */
HwArduino.Serial.available = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.available",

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
        // count
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("count");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Number of received bytes waiting in buffer (0 = nothing).";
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
        shape = this.canvas.paper.text(0,0,'?');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"?","font-size":14,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'available');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"available","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>available()</b> - HwArduino.Serial.available<br/>Returns number of bytes available for reading from serial port.<ul><li><i>count</i> - Number of received bytes waiting in buffer (0 = nothing).</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "count",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.available()", "requires": []}],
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

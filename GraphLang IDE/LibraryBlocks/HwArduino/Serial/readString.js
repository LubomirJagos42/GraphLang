/**
 *  @author LuboJ
 *  @description Arduino readString() - Reads characters from serial port into String until timeout.
 *  C++: Serial.readString()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {String} value - output port
 */
HwArduino.Serial.readString = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.readString",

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
        port.userData.datatype = "String";
        port.userData.docString = "Received text.";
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
        shape = this.canvas.paper.text(0,0,'abc');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"abc","font-size":12,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'readString');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"readString","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>readString()</b> - HwArduino.Serial.readString<br/>Reads characters from serial port into String until timeout.<ul><li><i>value</i> - Received text.</li></ul><i>Tip:</i> Waits for timeout (1 s) after last character.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.readString()", "requires": []}],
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

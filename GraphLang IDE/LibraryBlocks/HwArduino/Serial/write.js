/**
 *  @author LuboJ
 *  @description Arduino write() - Writes binary data (byte value or string) to serial port.
 *  C++: Serial.write(value)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {polymorphic} value - input port
 */
HwArduino.Serial.write = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.write",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "polymorphic";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Byte value (sent as raw byte, 65 is letter A) or String.";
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

        // Rectangle
        shape = this.canvas.paper.path('M28,17L72,17L72,41L28,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0x41');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"0x41","font-size":11,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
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

    docString: "<b>write(value)</b> - HwArduino.Serial.write<br/>Writes binary data (byte value or string) to serial port.<ul><li><i>value</i> - Byte value (sent as raw byte, 65 is letter A) or String.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.write({value})", "requires": []}],
    arduinoPythonTemplates: [{"code": "print(chr({value}) if isinstance({value}, int) else {value}, end='')", "requires": []}],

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

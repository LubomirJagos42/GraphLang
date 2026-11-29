/**
 *  @author LuboJ
 *  @description Arduino parseFloat() - Looks for next valid floating point number in incoming serial data.
 *  C++: Serial.parseFloat()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {float} value - output port
 */
HwArduino.Serial.parseFloat = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.parseFloat",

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
        port.userData.datatype = "float";
        port.userData.docString = "Parsed float, 0 on timeout.";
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
        shape = this.canvas.paper.text(0,0,'1.5');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"1.5","font-size":12,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'parseFloat');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"parseFloat","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>parseFloat()</b> - HwArduino.Serial.parseFloat<br/>Looks for next valid floating point number in incoming serial data.<ul><li><i>value</i> - Parsed float, 0 on timeout.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.parseFloat()", "requires": []}],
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

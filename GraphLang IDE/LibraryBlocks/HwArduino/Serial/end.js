/**
 *  @author LuboJ
 *  @description Arduino end() - Disables serial communication, RX and TX pins can be used as general input and output.
 *  C++: Serial.end()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 */
HwArduino.Serial.end = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.end",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,32L100,32');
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
        shape = this.canvas.paper.text(0,0,'');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"","font-size":12,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M42,22L58,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#C0392B","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M58,22L42,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#C0392B","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'end');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"end","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>end()</b> - HwArduino.Serial.end<br/>Disables serial communication, RX and TX pins can be used as general input and output.<i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.end()", "requires": []}],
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

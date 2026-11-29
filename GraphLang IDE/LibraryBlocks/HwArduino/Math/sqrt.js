/**
 *  @author LuboJ
 *  @description Arduino sqrt() - Returns square root of number.
 *  C++: sqrt(x)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {double} x - input port
 *  @returns {double} result - output port
 */
HwArduino.Math.sqrt = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.sqrt",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // x
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("x");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number (float).";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.docString = "Result of function.";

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

        // Line
        shape = this.canvas.paper.path('M28,30L32,28L37,39L43,18L72,18');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'x');
        shape.attr({"x":58,"y":32,"text-anchor":"middle","text":"x","font-size":16,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Math');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Math","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'sqrt');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"sqrt","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>sqrt(x)</b> - HwArduino.Math.sqrt<br/>Returns square root of number.<ul><li><i>x</i> - Number (float).</li><li><i>result</i> - Result of function.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["x"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "sqrt({x})", "requires": []}],
    arduinoPythonTemplates: [{"code": "math.sqrt({x})", "requires": []}],

    /**
     * @description Python imports needed by translateToPythonCode().
     * @returns {Array<string>}
     */
    translateToPythonCodeImport: function(){
        return ["import math"];
    },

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

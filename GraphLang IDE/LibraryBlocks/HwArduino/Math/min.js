/**
 *  @author LuboJ
 *  @description Arduino min() - Returns smaller of two numbers.
 *  C++: min(a, b)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} a - input port
 *  @param {long} b - input port
 *  @returns {long} result - output port
 */
HwArduino.Math.min = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.min",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // a
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("a");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "First number.";
        // b
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("b");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Second number.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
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
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M34,26L44,26L44,40L34,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
        shape.data("name","Rectangle");
        // Rectangle
        shape = this.canvas.paper.path('M56,16L66,16L66,40L56,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M30,40L70,40');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Math');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Math","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'min');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"min","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>min(a, b)</b> - HwArduino.Math.min<br/>Returns smaller of two numbers.<ul><li><i>a</i> - First number.</li><li><i>b</i> - Second number.</li><li><i>result</i> - Result of function.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["a", "b"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "min({a}, {b})", "requires": []}],
    arduinoPythonTemplates: [{"code": "min({a}, {b})", "requires": []}],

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

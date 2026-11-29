/**
 *  @author LuboJ
 *  @description Arduino max() - Returns larger of two numbers.
 *  C++: max(a, b)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} a - input port
 *  @param {long} b - input port
 *  @returns {long} result - output port
 */
HwArduino.Math.max = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.max",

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
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Rectangle
        shape = this.canvas.paper.path('M56,16L66,16L66,40L56,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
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
        shape = this.canvas.paper.text(0,0,'max');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"max","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>max(a, b)</b> - HwArduino.Math.max<br/>Returns larger of two numbers.<ul><li><i>a</i> - First number.</li><li><i>b</i> - Second number.</li><li><i>result</i> - Result of function.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["a", "b"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "max({a}, {b})", "requires": []}],
    arduinoPythonTemplates: [{"code": "max({a}, {b})", "requires": []}],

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

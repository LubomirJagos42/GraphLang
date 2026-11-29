/**
 *  @author LuboJ
 *  @description Arduino map() - Re-maps number from range fromLow..fromHigh to range toLow..toHigh (integer math, result is not constrained).
 *  C++: map(value, fromLow, fromHigh, toLow, toHigh)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} value - input port
 *  @param {long} fromLow - input port
 *  @param {long} fromHigh - input port
 *  @param {long} toLow - input port
 *  @param {long} toHigh - input port
 *  @returns {long} result - output port
 */
HwArduino.Math.map = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.map",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 16.666667));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number to map.";
        // fromLow
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fromLow");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Lower bound of current range.";
        // fromHigh
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 50.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fromHigh");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Upper bound of current range.";
        // toLow
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 66.666667));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("toLow");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Lower bound of target range.";
        // toHigh
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 83.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("toHigh");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Upper bound of target range.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 16.666667));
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
        shape = this.canvas.paper.path('M0,10L20,10');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,30L20,30');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,40L20,40');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,50L20,50');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,10L100,10');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M32,22L32,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,16L68,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M32,22L68,16');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M32,36L68,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M38,29L62,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M58,25L62,29L58,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Math');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Math","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'map');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"map","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>map(value, fromLow, fromHigh, toLow, toHigh)</b> - HwArduino.Math.map<br/>Re-maps number from range fromLow..fromHigh to range toLow..toHigh (integer math, result is not constrained).<ul><li><i>value</i> - Number to map.</li><li><i>fromLow</i> - Lower bound of current range.</li><li><i>fromHigh</i> - Upper bound of current range.</li><li><i>toLow</i> - Lower bound of target range.</li><li><i>toHigh</i> - Upper bound of target range.</li><li><i>result</i> - Result of function.</li></ul><i>Tip:</i> analogRead 0..1023 to analogWrite 0..255: map(value, 0, 1023, 0, 255). Use constrain to limit result.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value", "fromLow", "fromHigh", "toLow", "toHigh"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "map({value}, {fromLow}, {fromHigh}, {toLow}, {toHigh})", "requires": []}],
    arduinoPythonTemplates: [{"code": "int(({value} - {fromLow}) * ({toHigh} - {toLow}) / ({fromHigh} - {fromLow}) + {toLow})", "requires": []}],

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

/**
 *  @author LuboJ
 *  @description Arduino constrain() - Constrains number to be within range low..high.
 *  C++: constrain(x, low, high)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} x - input port
 *  @param {long} low - input port
 *  @param {long} high - input port
 *  @returns {long} result - output port
 */
HwArduino.Math.constrain = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.constrain",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // x
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("x");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number to constrain.";
        // low
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("low");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Lowest allowed value.";
        // high
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("high");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Highest allowed value.";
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
        shape = this.canvas.paper.path('M0,32L20,32');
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

        // Line
        shape = this.canvas.paper.path('M31,17L31,41');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M31,17L35,17');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M31,41L35,41');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M69,17L69,41');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M65,17L69,17');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M65,41L69,41');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":5,"ry":5,"cx":50,"cy":29,"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
        shape.data("name","Circle");
        // Label
        shape = this.canvas.paper.text(0,0,'Math');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Math","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'constrain');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"constrain","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>constrain(x, low, high)</b> - HwArduino.Math.constrain<br/>Constrains number to be within range low..high.<ul><li><i>x</i> - Number to constrain.</li><li><i>low</i> - Lowest allowed value.</li><li><i>high</i> - Highest allowed value.</li><li><i>result</i> - Result of function.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["x", "low", "high"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "constrain({x}, {low}, {high})", "requires": []}],
    arduinoPythonTemplates: [{"code": "min(max({x}, {low}), {high})", "requires": []}],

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

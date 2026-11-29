/**
 *  @author LuboJ
 *  @description Arduino random() - Returns pseudo random number in range min..max-1.
 *  C++: random(min, max)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} min - input port
 *  @param {long} max - input port
 *  @returns {long} result - output port
 */
HwArduino.Random.random = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Random.random",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // min
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("min");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Lowest value (inclusive).";
        // max
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("max");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Upper bound (exclusive).";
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
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.docString = "Result of function.";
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
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M36,17L60,17L60,41L36,41Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":42.0,"cy":23.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":54.0,"cy":23.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":48.0,"cy":29.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":42.0,"cy":35.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":54.0,"cy":35.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Label
        shape = this.canvas.paper.text(0,0,'Random');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Random","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'random');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"random","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>random(min, max)</b> - HwArduino.Random.random<br/>Returns pseudo random number in range min..max-1.<ul><li><i>min</i> - Lowest value (inclusive).</li><li><i>max</i> - Upper bound (exclusive).</li><li><i>result</i> - Result of function.</li></ul><i>Tip:</i> Call randomSeed once before loop, otherwise sequence is same after every reset.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["min", "max"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "random({min}, {max})", "requires": []}],
    arduinoPythonTemplates: [{"code": "random.randrange({min}, {max})", "requires": []}],

    /**
     * @description Python imports needed by translateToPythonCode().
     * @returns {Array<string>}
     */
    translateToPythonCodeImport: function(){
        return ["import random"];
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

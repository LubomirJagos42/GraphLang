/**
 *  @author LuboJ
 *  @description Arduino randomSeed() - Initializes pseudo random generator, use for example analogRead() of unconnected pin as seed.
 *  C++: randomSeed(seed)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {unsigned long} seed - input port
 */
HwArduino.Random.randomSeed = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Random.randomSeed",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // seed
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("seed");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Seed number, e.g. analogRead of unconnected analog pin.";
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
        shape = this.canvas.paper.path('M30,19L50,19L50,39L30,39Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":35.0,"cy":24.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":45.0,"cy":24.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":40.0,"cy":29.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":35.0,"cy":34.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":45.0,"cy":34.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Rectangle
        shape = this.canvas.paper.path('M61,22L66,27L66,35L61,40L56,35L56,27Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#6AA84F","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'Random');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Random","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'randomSeed');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"randomSeed","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydCZAURdbH3+AJIiqIggoMKpcS+iHeBxigoKKugIAKXiEGoYSrgIog+qk7qBiLiK7nBx6IfhLgcigirGgIiseKhMfKpTDIcISIhohAgExv/ZLJtqbtI7u7pnu6603M68x6+d7LzH/Vv/Komp46Ef1RBBSBWotAHdEfRUARqLUIKEFr7anRhikCIkpQvQoUgVqMgBI0fydHa1YEUiKgBE0JkRooAvlDQAmaP+y1ZkUgJQJFTdAOHTqISvFjkPIqL2CDoiZoAZ8XbXrNIlAw0UNB0CVLlohK8WFQMCzLoqGhIGgW+KirIpBXBJSgeYVfK1cEkiOgBE2Oj5YqAnlFoAgJmlc8tXJFIFAElKCBwqnBFIFgEVCCBounRlMEAkVACRoonBpMEQgWASVosHiGPJp2P2gElKBZIMrLD40aNZK6desmlI4dO8rrr78uu3fvzqKm7F03btworVu3loEDB2YfTCPkDAElaABQc+E///zz8uqrr1aToUOHSkVFhQwYMEDGjx8vkUhE9EcRSAcBJWg6aCWwPfzww+WSSy6Rnj17VpPRo0fLggULpEmTJvLkk0/KmjVrEkRQtSIQHwElaHxcAtMyunbu3FnWr18vy5cvDyyuBgoHAu4EDQcegfeypKRE9t57bxP3999/NykfrElZm55yyilywAEHmDUsaZcuXeSjjz7CxMjWrVulW7duZu24dOlSOe+884wt617y6Iyh72PlypVmJCcecscddwhxfCbR7ObNm2XIkCFy6KGHmrgNGjSQm2++WdatWxe1IcPalXaw7mamQFzbBur7+eef5ZZbbhH80Z999tny1Vdf4aqSBQJK0CzAc3H96aefZNmyZXLwwQdLaWmp8MNadOTIkWZtetBBB5np76RJk+S6666Tzz77TPr06SPffPMNplFZuHChnH/++dKiRQvBFhJ9+umnRue3/eKLL6RTp05man333XfLxIkTDeGvv/562b59ezQeme+//17OPfdcY9OvXz8T98Ybb5TJkycb/ZdffolZVCAi5Ny1a5fxIeaHH34ol19+uVx44YVC+XPPPSc33XST+esh+rNp06aov2bSR0AJmj5mTh6Q8LvvvpNBgwbJ4sWLDenatGljfJnuvv/++9K9e3d54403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",

    jsonDocument: [],

    docString: "<b>randomSeed(seed)</b> - HwArduino.Random.randomSeed<br/>Initializes pseudo random generator, use for example analogRead() of unconnected pin as seed.<ul><li><i>seed</i> - Seed number, e.g. analogRead of unconnected analog pin.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["seed"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "randomSeed({seed})", "requires": []}],
    arduinoPythonTemplates: [{"code": "random.seed({seed})", "requires": []}],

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

/**
 *  @author LuboJ
 *  @description randomInt(min, max)
 *  Returns pseudo random integer in range min..max-1 (max is exclusive). When max <= min returns min.
 *  C++: (({max}) > ({min}) ? ({min}) + rand() % (({max}) - ({min})) : ({min}))
 *  python: (random.randrange({min}, {max}) if {max} > {min} else {min})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} min - input port, Lowest value (inclusive).
 *  @param {int} max - input port, Upper bound (exclusive).
 *  @returns {int} result - output port, Random integer.
 */
HwRaspiZero.Random.randomInt = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Random.randomInt",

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
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Lowest value (inclusive).";
        // max
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("max");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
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
        port.userData.datatype = "int";
        port.userData.docString = "Random integer.";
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
        shape.attr({"rx":2,"ry":2,"cx":42,"cy":23,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":54,"cy":23,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":48,"cy":29,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":42,"cy":35,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":54,"cy":35,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Label
        shape = this.canvas.paper.text(0,0,"Random");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Random","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"randomInt");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"randomInt","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>randomInt(min, max)</b> - HwRaspiZero.Random.randomInt<br/>Returns pseudo random integer in range min..max-1 (max is exclusive). When max &lt;= min returns min.<ul><li><i>min</i> - Lowest value (inclusive).</li><li><i>max</i> - Upper bound (exclusive).</li><li><i>result</i> (output) - Random integer.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["min", "max"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(({max}) > ({min}) ? ({min}) + rand() % (({max}) - ({min})) : ({min}))", "requires": []}],
    raspiPythonTemplates: [{"code": "(random.randrange({min}, {max}) if {max} > {min} else {min})", "requires": []}],
    raspiCppImports: ["#include <cstdlib>", "#include <ctime>"],
    raspiPythonImports: ["import random"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});

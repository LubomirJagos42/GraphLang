/**
 *  @author LuboJ
 *  @description seed(seed)
 *  Initializes pseudo random generator with given seed, same seed gives same sequence of numbers.
 *  C++: srand((unsigned int)({seed}))
 *  python: random.seed({seed})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} seed - input port, Seed value.
 */
HwRaspiZero.Random.seed = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Random.seed",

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
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Seed value.";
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
        shape = this.canvas.paper.text(0,0,"seed");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"seed","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>seed(seed)</b> - HwRaspiZero.Random.seed<br/>Initializes pseudo random generator with given seed, same seed gives same sequence of numbers.<ul><li><i>seed</i> - Seed value.</li></ul><i>Tip:</i> Use seedTime once at program start for different numbers in every run.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["seed"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "srand((unsigned int)({seed}))", "requires": []}],
    raspiPythonTemplates: [{"code": "random.seed({seed})", "requires": []}],
    raspiCppImports: ["#include <cstdlib>", "#include <ctime>"],
    raspiPythonImports: ["import random"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});

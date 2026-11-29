/**
 *  @author LuboJ
 *  @description seedTime()
 *  Initializes pseudo random generator from current time, numbers differ in every program run.
 *  C++: srand((unsigned int)time(nullptr))
 *  python: random.seed()
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 */
HwRaspiZero.Random.seedTime = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Random.seedTime",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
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
        shape = this.canvas.paper.text(0,0,"seedTime");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"seedTime","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>seedTime()</b> - HwRaspiZero.Random.seedTime<br/>Initializes pseudo random generator from current time, numbers differ in every program run.<ul></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "srand((unsigned int)time(nullptr))", "requires": []}],
    raspiPythonTemplates: [{"code": "random.seed()", "requires": []}],
    raspiCppImports: ["#include <cstdlib>", "#include <ctime>"],
    raspiPythonImports: ["import random"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});

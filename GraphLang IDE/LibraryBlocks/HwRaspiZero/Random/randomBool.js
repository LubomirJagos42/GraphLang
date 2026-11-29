/**
 *  @author LuboJ
 *  @description randomBool()
 *  Returns true or false with same probability (coin flip).
 *  C++: (rand() % 2 == 1)
 *  python: (random.random() < 0.5)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {bool} result - output port, Random boolean.
 */
HwRaspiZero.Random.randomBool = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Random.randomBool",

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
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "Random boolean.";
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
        shape = this.canvas.paper.text(0,0,"coin");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"coin","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>randomBool()</b> - HwRaspiZero.Random.randomBool<br/>Returns true or false with same probability (coin flip).<ul><li><i>result</i> (output) - Random boolean.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(rand() % 2 == 1)", "requires": []}],
    raspiPythonTemplates: [{"code": "(random.random() < 0.5)", "requires": []}],
    raspiCppImports: ["#include <cstdlib>", "#include <ctime>"],
    raspiPythonImports: ["import random"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});

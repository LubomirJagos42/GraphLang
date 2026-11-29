/**
 *  @author LuboJ
 *  @description timestamp()
 *  Returns current local date and time as text YYYY-MM-DD HH:MM:SS, useful for log files.
 *  C++: [](){ std::time_t now = std::time(nullptr); char buffer[32]; std::strftime(buffer, sizeof(buffer), "%Y-%m-%d %H:%M:%S", std::localtime(&now)); return std::string(buffer); }()
 *  python: time.strftime("%Y-%m-%d %H:%M:%S")
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {string} text - output port, Date and time text.
 */
HwRaspiZero.Time.timestamp = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Time.timestamp",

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
        // text
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "Date and time text.";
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
        shape = this.canvas.paper.path('M30,18L70,18L70,40L30,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M30,24L70,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"12:00");
        shape.attr({"x":50,"y":32,"text-anchor":"middle","text":"12:00","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"Time");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"timestamp");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"timestamp","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>timestamp()</b> - HwRaspiZero.Time.timestamp<br/>Returns current local date and time as text YYYY-MM-DD HH:MM:SS, useful for log files.<ul><li><i>text</i> (output) - Date and time text.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: "text",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](){ std::time_t now = std::time(nullptr); char buffer[32]; std::strftime(buffer, sizeof(buffer), \"%Y-%m-%d %H:%M:%S\", std::localtime(&now)); return std::string(buffer); }()", "requires": []}],
    raspiPythonTemplates: [{"code": "time.strftime(\"%Y-%m-%d %H:%M:%S\")", "requires": []}],
    raspiCppImports: ["#include <unistd.h>", "#include <chrono>", "#include <ctime>", "#include <cstdint>", "#include <string>"],
    raspiPythonImports: ["import time"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});

/**
 *  @author LuboJ
 *  @description Arduino millis() - Returns number of milliseconds since board started running current program (overflows after ~50 days).
 *  C++: millis()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {unsigned long} time - output port
 */
HwArduino.Time.millis = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Time.millis",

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
        // time
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("time");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.docString = "Milliseconds since start (unsigned long).";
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

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":12,"ry":12,"cx":40,"cy":28,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M40,28L40,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M40,28L46,31');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'ms');
        shape.attr({"x":64,"y":33,"text-anchor":"middle","text":"ms","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Time');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'millis');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"millis","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>millis()</b> - HwArduino.Time.millis<br/>Returns number of milliseconds since board started running current program (overflows after ~50 days).<ul><li><i>time</i> - Milliseconds since start (unsigned long).</li></ul><i>Tip:</i> Use for timing without blocking delay().<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "time",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "millis()", "requires": []}],
    arduinoPythonTemplates: [{"code": "int(time.time() * 1000)", "requires": []}],

    /**
     * @description Python imports needed by translateToPythonCode().
     * @returns {Array<string>}
     */
    translateToPythonCodeImport: function(){
        return ["import time"];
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

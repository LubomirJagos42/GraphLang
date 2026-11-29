/**
 *  @author LuboJ
 *  @description Arduino delay() - Pauses program for given number of milliseconds.
 *  C++: delay(delay_ms)
 *  Error ports error_in/error_out are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {uint} delay_ms - input port
 */
HwArduino.Time.delay = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Time.delay",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // delay_ms
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("delay_ms");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "uint";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pause length in milliseconds.";
        // error_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("error_in");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect error output of node which must run before this one.";
        // error_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("error_out");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to error input of node which must run after this one.";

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
        shape = this.canvas.paper.path('M33,16L55,16L46,29L55,42L33,42L42,29Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Rectangle
        shape = this.canvas.paper.path('M38,37L50,37L53,41L35,41Z');
        shape.attr({"stroke":"#E5C07B","stroke-width":1,"fill":"#E5C07B","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'ms');
        shape.attr({"x":66,"y":33,"text-anchor":"middle","text":"ms","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Time');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'delay');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"delay","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>delay(delay_ms)</b> - HwArduino.Time.delay<br/>Pauses program for given number of milliseconds.<ul><li><i>delay_ms</i> - Pause length in milliseconds.</li></ul><i>Tip:</i> Blocks program, interrupts still run.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["delay_ms"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["error_in", "error_out"],
    arduinoCppTemplates: [{"code": "delay({delay_ms})", "requires": []}],
    arduinoPythonTemplates: [{"code": "time.sleep({delay_ms} / 1000.0)", "requires": []}],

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

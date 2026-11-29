/**
 *  @author LuboJ
 *  @description Arduino delayMicroseconds() - Pauses program for given number of microseconds (accurate from 3 us up to 16383 us).
 *  C++: delayMicroseconds(us)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {uint} us - input port
 */
HwArduino.Time.delayMicroseconds = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Time.delayMicroseconds",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // us
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("us");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "uint";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pause length in microseconds.";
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
        shape = this.canvas.paper.path('M33,16L55,16L46,29L55,42L33,42L42,29Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Rectangle
        shape = this.canvas.paper.path('M38,37L50,37L53,41L35,41Z');
        shape.attr({"stroke":"#E5C07B","stroke-width":1,"fill":"#E5C07B","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'us');
        shape.attr({"x":66,"y":33,"text-anchor":"middle","text":"us","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Time');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'delayUs');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"delayUs","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>delayMicroseconds(us)</b> - HwArduino.Time.delayMicroseconds<br/>Pauses program for given number of microseconds (accurate from 3 us up to 16383 us).<ul><li><i>us</i> - Pause length in microseconds.</li></ul><i>Tip:</i> For longer pauses use delay().<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["us"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "delayMicroseconds({us})", "requires": []}],
    arduinoPythonTemplates: [{"code": "time.sleep({us} / 1000000.0)", "requires": []}],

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

/**
 *  @author LuboJ
 *  @description Arduino noInterrupts() - Disables interrupts (time critical code), enable them again by interrupts().
 *  C++: noInterrupts()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 */
HwArduino.Interrupts.noInterrupts = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Interrupts.noInterrupts",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,32L100,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M50,15L40,31L48,31L44,43L60,25L52,25L56,15Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#DDDDDD","opacity":1});
        shape.data("name","Rectangle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":14,"ry":14,"cx":50,"cy":29,"stroke":"#C0392B","stroke-width":3,"fill":"none","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M40,19L60,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#C0392B","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Interrupt');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Interrupt","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'noInterrupts');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"noInterrupts","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>noInterrupts()</b> - HwArduino.Interrupts.noInterrupts<br/>Disables interrupts (time critical code), enable them again by interrupts().<i>Tip:</i> millis(), Serial and tone() stop working while interrupts are disabled.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "noInterrupts()", "requires": []}],
    arduinoPythonTemplates: null,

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

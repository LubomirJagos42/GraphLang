<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<title></title>
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="viewport" content="width=device-width, minimum-scale=1.0" />
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />

   <link type="text/css" rel="stylesheet" href="<?php echo $htmlIncludeDirPrefix; ?>/css/aristo/jquery-ui-1.8.16.custom.css" />
   <link type="text/css" rel="stylesheet" href="<?php echo $htmlIncludeDirPrefix; ?>/css/jquery.layout.css" />
   <link type="text/css" rel="stylesheet" href="<?php echo $htmlIncludeDirPrefix; ?>/css/application.css" />
   <link type="text/css" rel="stylesheet" href="<?php echo $htmlIncludeDirPrefix; ?>/css/GraphLang_application.css" />

    <style type="text/css">
      .palette_node_element{
        float: left; /*LuboJ*/
        margin: 5px 5px 5px 5px;
        padding: 5px 5px 5px 5px;
        font-size: 12px;
      }
      .palette_node_element img{
        max-width: 60px;
      }
      /* node category menu in left navigation pane */
      #nodeCategoryMenu{
          clear: both;
          margin: 2px 2px 4px 2px;
          padding: 4px;
          text-align: left;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          color: #e8e8e8;
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 6px;
      }
      #nodeCategoryMenu a{ color: #9fd0ff; text-decoration: none; }
      #nodeCategoryMenu a:hover{ text-decoration: underline; }
      #nodeCategoryMenu .ncm_breadcrumb{ line-height: 18px; }
      #nodeCategoryMenu .ncm_breadcrumb a{ white-space: nowrap; }
      #nodeCategoryMenu .ncm_current{ overflow-wrap: anywhere; }
      #nodeCategoryMenu .ncm_separator{ margin: 0 4px; color: #888; }
      #nodeCategoryMenu .ncm_current{ font-weight: bold; color: #fff; }
      #nodeCategoryMenu .ncm_up{ display: block; margin-top: 4px; }
      #nodeCategoryMenu .ncm_list{ margin-top: 5px; display: flex; flex-wrap: wrap; gap: 2px; }
      #nodeCategoryMenu .ncm_item{
          display: inline-flex; align-items: center; max-width: 100%;
          padding: 2px 4px; border: none; border-radius: 3px;
          background: rgba(255, 255, 255, 0.10); color: #f0f0f0;
          font-size: 11px; text-align: left; cursor: pointer;
      }
      #nodeCategoryMenu .ncm_item:hover{ background: rgba(255, 255, 255, 0.25); }
      #nodeCategoryMenu .ncm_name{ overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      #nodeCategoryMenu .ncm_count{ margin-left: 3px; color: #aaa; font-size: 9px; }
      #nodeCategoryMenu .ncm_arrow{ margin-left: 2px; font-weight: bold; color: #9fd0ff; }
      #nodeCategoryMenu .ncm_empty{ margin-top: 6px; font-style: italic; color: #bbb; }
    </style>

    <script src="<?php echo $htmlIncludeDirPrefix; ?>/lib/jquery.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/lib/jquery-ui.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/lib/jquery.browser.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/lib/jquery.layout.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/lib/jquery.ui.touch-punch.js"></script>

<!--     <script src="../draw2d/dist/draw2d.js"></script>   -->
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/../draw2d_hardCopy/draw2d.js"></script>

    <script type="text/javascript">
        /**
         *  GLOBAL DEFINITIONS
         *    - save reference to canvas to have it globally acessible
         *    - init empty variable object for each library, otherwise there would be error in console
         */
        var appCanvas;

        /*
         *  Default project info
         */
        GLOBAL_PROJECT_INFO_CODE_TEMPLATE = "<?= $projectInfo["project_code_template"]?>";

        /*
         *  Default tree object initialization for javascript - php generated from DB
         */
        GraphLang = {}; //this is used for utils and so, must be here by default, TODO: below it can be redefine again as object tree for nodes is rerecreated!!!

<?php foreach ($nodeDefaultTreeDefinition as $newObjectName){echo("\t\t$newObjectName = {};\n");} ?>

        let global_allNodeCategoriesList = [
<?php foreach ($nodeDefaultTreeDefinition as $newObjectName){echo("\t\t\t\"$newObjectName\",\n");} ?>
        ];

        GraphLang.StorageHexNodeSchematics = [];
    </script>

    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/Application.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/View.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/Toolbar.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/AI_Router_1.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/HoverConnection.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/MultilineInplaceEditor.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/SelectOptionInplaceEditor.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/JailhouseAwareSelectionPolicy.js"></script>

    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/Utils.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/Debugger.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/DebuggerPython.js"></script>
<!--    <script src="<?php //echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/TranslateToCppCode_1.js"></script>--> <!-- OBSOLETE, REPLACED BY GENERAL TRANSCRIPTOR CLASS -->
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/TranslateToPythonCode_1.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/FlatBuffersSchema.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/TranslateToCppCode_2_TranslatorObject.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/TranslateToPythonCode_2_TranslatorObject.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/TranslateToGeneralCode_1.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/RightRelPortLocator.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/BottomRelPortLocator.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/LeftRelPortLocator.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/TopRelPortLocator.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/CommandDelete.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/KeyboardDeletePolicy.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/Color.js"></script>
    <script src="<?php echo $htmlIncludeDirPrefix; ?>/GraphLangUtils/ArrayClusterInPlaceEditor.js"></script>

    <script src="<?php echo $htmlIncludeDirPrefix; ?>/gui/LocalBrowserTabSync.js"></script>

    <!-- user defined nodes place to insert -->
	<script type="text/javascript" src="?q=getJavascriptForNodes&projectId=<?php echo($currentProject);?>"></script>

 <script type="text/javascript">

var app = {};   //definition for app object is here to have it globaly accesible
document.addEventListener("DOMContentLoaded",function () {
     app = new example.Application();

     /**
      *   WIRE CONNECTION policy
      */
     app.view.installEditPolicy(  new draw2d.policy.connection.DragConnectionCreatePolicy({
        createConnection: function(){
            var newWire = new HoverConnection();
            var newWireColor = new GraphLang.Utils.Color();
            newWire.setColor(newWireColor.getByName('broken'));

            return newWire;
        },
        delegateTarget: function(requestingFigure, connectTarget){
            // we allow that a figure with a special class is droppable to a connection
            //
            if(requestingFigure instanceof TunnelFigure && connectTarget instanceof draw2d.Connection){
                return connectTarget;
            }

            return this._super(requestingFigure, connectTarget);
        }
      }));

     /**
      *   JAILHOUSE SELECTION policy
      *   - Replaces default BoundingboxSelectionPolicy to enable drag-selection inside jailhouses
      */
     app.view.uninstallEditPolicy(new draw2d.policy.canvas.BoundingboxSelectionPolicy());
     app.view.installEditPolicy(new draw2d.policy.canvas.JailhouseAwareSelectionPolicy());

      //draw2d.command.CommandStackListener

      /*
       *  KEYBOARD reactions
       */
      //app.view.uninstallEditPolicy(new draw2d.policy.canvas.DefaultKeyboardPolicy());
      //app.view.installEditPolicy(new GraphLang.Utils.KeyboardDeletePolicy());

      /**
       *  Adding actions TRIGGERED AFTER COMMAND STACK WAS CHANGED, ie. some command run succesfully
       *  Update JSON representation of canvas
       */
      appCanvas = app.view;

        /**
         *  Set canvas object to code translator, translator is created at time when appCanvas doesn't exists therefore need to be set here later.
         */
        GraphLang.Utils.TranslateToGeneralCodeObj.setCanvas(appCanvas);
        GraphLang.Utils.TranslateToPythonCodeObj.setCanvas(appCanvas);

      app.view.getCommandStack().addEventListener(function(e){
          //postChangeEvent is notification when command already run
          if(e.isPostChangeEvent()){
  	          displayJSON(appCanvas);              //update JSON string somewhere in log window on canvas


              /*
               *  Change wire color by source port.
               */
              var lastCommand = e.getCommand();
              if (lastCommand.getLabel() == 'Connect Ports'){
                var wireColor = new GraphLang.Utils.Color();
                if (lastCommand.source.userData == null) return lastCommand.connection.setColor(wireColor.getByName('broken'));
                var portDatatype = lastCommand.source.userData.datatype;
                portDatatype = portDatatype ? portDatatype : 'broken';
                lastCommand.connection.setColor(wireColor.getByName(portDatatype));

                //GraphLang.Utils.detectTunnels(appCanvas, lastCommand.connection);  //there is also in Utils.js in Connection() LOOK THERE
                GraphLang.Utils.detectTunnels2(appCanvas, lastCommand.connection);
              }

              /*
               *  Recalculate all tunnels. This should be act just for particular wire, but for now I don't have this function just for one wire.
               *  THIS IS NOT RUNNING HOW IT SHOULD BE, BUT FOR DEBUGGING PROBABLY ENOUGH GOOD
               *    It's creating tunnels even when block is moved and wire goes through structures like while or case
               */
               //GraphLang.Utils.detectTunnels(appCanvas);  //there is also in Utils.js in Connection() LOOK THERE

  	      }
  	  });

      /*
       *    CREATE AUXILIARY SMALL CANVAS ON DEFINED ELEMENT IN RIGHT PANE WHERE HELP WILL BE DISPLAYED
       */
      appCanvas3 = new draw2d.Canvas('schematicBlockDocumentationCanvas');

      /*
       *	LOADING FILE INTO BOTTOM CANVAS
	   */
	  appCanvas2 = app.view2;
      //reader.unmarshal(appCanvas2, jsonDocument2);


      /*****************************************************************************
       * LOAD PICTURES TO USER DEFINED NODES IN LEFT TOOLBOX
       *****************************************************************************/
      $('#navigation').children('div[id="GraphLang.UserDefined"]').children('div').each(function(index,htmlObj){
        jsCode="new " + htmlObj.getAttribute('data-shape') + "()";
        nodeObj = eval(jsCode);

        if (nodeObj.symbolPicture) {
          var imgElement = new Image();

          base64Image = nodeObj.symbolPicture;
          if (base64Image == "") base64Image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAR+SURBVHhe7Zu7LzVBGMZPkEgQhUQoNILCLUFcGtdeVAqF2u0PEBIaoVfq9KIQhRBaSsQ1RCkRJO7XuLxfnklmc867M7uzvu/bM2ePJ3mC2dnszG/fmXl3dsUozRXjBemmXwC8IN30C4AXpJu0AF5eXmhmZoYmJyfp6emJH46MtACmp6cpFosJd3R00MPDA68SCWkBjI+POwDg9vZ2ur+/59VSXloANzc34s5zCHd3d7xqSksLAMIdR6ejDMETAITOekXC19cXPT8/89NSRr4AIHSWRwKgIEIAYHh4mEpLS6m6ujpprq+vp4WFBd50XxkBgHQQHh8f6erqihoaGhKOJcNVVVW82b4yBgCpIHR2dtL7+7vIG7q6uigzMzM0Z2VlUUZGRngAICRFHAIi4e3tjb6/v+ng4CA0Hx0d0dLSkgOhpqaGN9dXgQB8fHyIn7jjqokRURC2zs7OwgOA2X5wcJBub28FBIQ/hxD2Erm/vx8eAKioqEjMuIABqyIhTAihA8CSg4u1tbWJkMdS+K8hYGzv7u6KecVPSQMA7+3tiTLV6gAoQSHs7OwIsLJDuNby8jKvlqCkAcAyhJlYSgUhyAPU+fm5GF7x58vrbG1t8eqOrAEAqSCYPkpPTU25Oi/d29vLqzuyCgCkeoAygdDX1+fquHRdXR2v7sg6ABA6q5oYvYYD33+Id3d3N6/uyEoAkA6CbmI8OTmhnJwcV+fh1dVVXt2RtQAg1XDwgrC2tkYVFRVO3cLCQpqbm+PVEmQ1AAi5QpBIQORsbGyIu35xccEPu2Q1ACQy8kmRR8JP8gSVrAbQ399PjY2N9Pr6qoTgNzGayFoAs7OzCR1FNKggmCyRXrISwMrKitMoaaS4gIBo+JcQrANwfHxMBQUFCR2Ubm1tFVGg20/wGg64FlLiy8vLhHKrAKAD8Q9LKgMCHqNN9xO2t7dFOa6HOlgax8bG6PPzUxy3CkBPT4+rwypjOAAChoQqEiSE09NTbXI0MDAg6hweHtoBYHR01NVIL0sIujwB0XR9fU0tLS2uc6XX19dFrpB0APPz867GmVhuquhWB7nrhHr8XBhZ4+bmJuXm5oq/QwUA6qCPTYzs7GxX40yNjuryBBzDMPGC0NzcTPn5+eL3UAHk5eWJlLW8vNzVqKD2yhPi3zvoIEiHCgCTU0lJiasRP7WEoMsTTCCECuB/WM4JujwBcACJA5JOeQBwPARVnoBjOgiRAAD75QmAgGjgxyIDAPbLE+TyGT8nRAoA7JcnoDx+iYwcANg0T8D3CcXFxby5vrIeAGySJ+D5YWhoSNQJopQAAJvkCZB8SjRVygCA/fKEn3zRGhhAZWWlq2Fh2i9P4PsJfko5ADC+T8DOED7QUkVCEAiBASwuLlJTUxPV1tYmzWVlZTQyMiI+0fvb7xMCA7BFmAwBANK9lTaBkLIAuFQQ8LfXRisUGQCQCgIiAR9+6xQpAJDqhSxevesUOQAQfzWP/3zRKZIAICRFExMTovOYMHWKLABT/QLgBemmXwC8IN2U9gD+AMNkpU/nN6DpAAAAAElFTkSuQmCC";

          imgElement.src = base64Image;
          htmlObj.append(imgElement);
        }
      });

    <?php
        #   THIS HERE WILL GENERATE LOAD SCHEMATIC FROM NODE WHEN nodeId or nodeClassName is provided
        if ($nodeClassName){
            echo("// THIS WILL LOAD SCHEMATIC INTO MAIN CANVAS IF IT IS SPECIFIED IN URL\n");
            echo("let loadedClass = new $nodeClassName();\n");
            echo("if (loadedClass.jsonDocument) GraphLang.Utils.displayContents2(loadedClass.jsonDocument, appCanvas);\n");
            echo("else console.warn(\"Loaded node $nodeId, $nodeClassName has no schematic!\");\n");
            echo("\n");
            echo("//THIS WILL ADD CURRENT CLASS AND DISPLAY NAME INTO INPUT FORMS\n");
            echo("document.querySelector('#schematicName').value = '$nodeClassName';\n");
            echo("document.querySelector('#schematicDisplayName').value = '$nodeDisplayName';\n");
            echo("\n");
            echo("//THIS WILL PRETEND THAT NODE WAS LOADED FROM FILE ON DRIVE, FOR CASE IT WILL BE SAVED TO DRIVE TO GENERATE JS CODE WITH ALL THING PERSISTED\n");
            echo("GraphLang.Utils.loadedNodeShapeAndSchematicStr = {};\n");
            echo("GLOBAL_CURRENT_LOADED_OBJECT_PARENT = '$nodeClassParent';\n");
            echo("GLOBAL_CURRENT_LOADED_OBJECT_CODE_CONTENT = GraphLang.Utils.hex_to_ascii('$nodeCodeContent');\n");
        }
    ?>
});

/**
 *  After page is loaded add picture to each menu node item.
 */
$(document).ready(function(){
    $('#navigation div.palette_node_element').each(function () {
        var nodeObj = eval('new ' + $(this).attr('data-shape') + '()');

        base64Image = nodeObj.symbolPicture;
        if (base64Image == "") base64Image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAR+SURBVHhe7Zu7LzVBGMZPkEgQhUQoNILCLUFcGtdeVAqF2u0PEBIaoVfq9KIQhRBaSsQ1RCkRJO7XuLxfnklmc867M7uzvu/bM2ePJ3mC2dnszG/fmXl3dsUozRXjBemmXwC8IN30C4AXpJu0AF5eXmhmZoYmJyfp6emJH46MtACmp6cpFosJd3R00MPDA68SCWkBjI+POwDg9vZ2ur+/59VSXloANzc34s5zCHd3d7xqSksLAMIdR6ejDMETAITOekXC19cXPT8/89NSRr4AIHSWRwKgIEIAYHh4mEpLS6m6ujpprq+vp4WFBd50XxkBgHQQHh8f6erqihoaGhKOJcNVVVW82b4yBgCpIHR2dtL7+7vIG7q6uigzMzM0Z2VlUUZGRngAICRFHAIi4e3tjb6/v+ng4CA0Hx0d0dLSkgOhpqaGN9dXgQB8fHyIn7jjqokRURC2zs7OwgOA2X5wcJBub28FBIQ/hxD2Erm/vx8eAKioqEjMuIABqyIhTAihA8CSg4u1tbWJkMdS+K8hYGzv7u6KecVPSQMA7+3tiTLV6gAoQSHs7OwIsLJDuNby8jKvlqCkAcAyhJlYSgUhyAPU+fm5GF7x58vrbG1t8eqOrAEAqSCYPkpPTU25Oi/d29vLqzuyCgCkeoAygdDX1+fquHRdXR2v7sg6ABA6q5oYvYYD33+Id3d3N6/uyEoAkA6CbmI8OTmhnJwcV+fh1dVVXt2RtQAg1XDwgrC2tkYVFRVO3cLCQpqbm+PVEmQ1AAi5QpBIQORsbGyIu35xccEPu2Q1ACQy8kmRR8JP8gSVrAbQ399PjY2N9Pr6qoTgNzGayFoAs7OzCR1FNKggmCyRXrISwMrKitMoaaS4gIBo+JcQrANwfHxMBQUFCR2Ubm1tFVGg20/wGg64FlLiy8vLhHKrAKAD8Q9LKgMCHqNN9xO2t7dFOa6HOlgax8bG6PPzUxy3CkBPT4+rwypjOAAChoQqEiSE09NTbXI0MDAg6hweHtoBYHR01NVIL0sIujwB0XR9fU0tLS2uc6XX19dFrpB0APPz867GmVhuquhWB7nrhHr8XBhZ4+bmJuXm5oq/QwUA6qCPTYzs7GxX40yNjuryBBzDMPGC0NzcTPn5+eL3UAHk5eWJlLW8vNzVqKD2yhPi3zvoIEiHCgCTU0lJiasRP7WEoMsTTCCECuB/WM4JujwBcACJA5JOeQBwPARVnoBjOgiRAAD75QmAgGjgxyIDAPbLE+TyGT8nRAoA7JcnoDx+iYwcANg0T8D3CcXFxby5vrIeAGySJ+D5YWhoSNQJopQAAJvkCZB8SjRVygCA/fKEn3zRGhhAZWWlq2Fh2i9P4PsJfko5ADC+T8DOED7QUkVCEAiBASwuLlJTUxPV1tYmzWVlZTQyMiI+0fvb7xMCA7BFmAwBANK9lTaBkLIAuFQQ8LfXRisUGQCQCgIiAR9+6xQpAJDqhSxevesUOQAQfzWP/3zRKZIAICRFExMTovOYMHWKLABT/QLgBemmXwC8IN2U9gD+AMNkpU/nN6DpAAAAAElFTkSuQmCC";

        if (nodeObj.symbolPicture !== undefined){
            $(this).prepend('<img src="' + base64Image + '" />');
        }
    });
});

/**
 *  This is called on event and serializing canvas into JSON format here to have some results.
 *  @return Return value is JSON string to be able produce obj on another place
 */
function displayJSON(canvas){
    var writer = new draw2d.io.json.Writer();
    var jsonStr = "";
    writer.marshal(appCanvas,function(json){
      //LuboJ modification to remove Tunnels, they appear in json after executionOrder, THIS IS PROBLEM, this solution is just for now
      var clearedJson = [];
      var wrongJson = [];
      for (var k = 0; k < json.length; k++){
        if (json[k].type.toLowerCase().search("tunnel") == -1) clearedJson.push(json[k]);
        else wrongJson.push(json[k]);
      }

      jsonStr = JSON.stringify(clearedJson, null, 2);
      $("#json").text(jsonStr);

      //LuboJ auxiliary view
      jsonStr = JSON.stringify(wrongJson, null, 2);
      $("#json2").text(jsonStr);
    });
    return jsonStr;
}

/*****************************************************************************************************************************************
 *  All nodes in project
 *****************************************************************************************************************************************/
let global_allProjectNodesList = [
    <?php
    foreach (array_keys($nodesNamesWithCategories) as $categoryName){
        foreach ($nodesNamesWithCategories[$categoryName] as $node){
            echo("'".$node['className']."',\n");
        }
    }
    ?>
];

/*****************************************************************************************************************************************
 *  Obtain list of all user defined node by traversing all categories and look into each node if it has non-empty jsonDocument property
 *      1. get user defined from DB, et nodes which parent is directly ...UserDefinedNode...
 *      2. Go through all nodes categories and look if their jsonDocument property is not empty, ie. if they have some schematic inside
 *      3. Go through all nodes in project and look if their parents are user defined, if yes then add it to list
 *****************************************************************************************************************************************/

//  1. step - This will get nodes from DB which are direct descendant of UserDefinedNode
let global_allUserDefinedNodesList = [
    <?php
        $k = 0;
        foreach ($userDefinedNodesClassNames as $className){
            echo("'$className',\n");
        }
    ?>
];

//  2. step - Next we iterate over all categories children and look if they are user defined nodes what means they have defined not empty jsonDocument
for (let nodeName of global_allProjectNodesList){
    try{
        let nodeObj = eval(`new ${nodeName}()`);
        if (nodeObj.jsonDocument !== undefined &&
            nodeObj.jsonDocument instanceof Array &&
            nodeObj.jsonDocument.length > 0 &&
            !global_allUserDefinedNodesList.includes(nodeName)
        ){
            global_allUserDefinedNodesList.push(nodeName);
        }
    }catch(e){
        console.log(e);
    }
}

// 3. step - Again going through all project nodes and look if they are not children of some user defined node what means they are also user defined node
for (let nodeName of global_allProjectNodesList){
    try{
        let nodeObj = eval(`new ${nodeName}()`);
        if (
            !global_allUserDefinedNodesList.includes(nodeName)
        ){
            //traverse object to its top parent and always look into already obtained
            //list of user defined nodes, if there is some node from it then also actual node is user defined
            let parentNodeObj = nodeObj;
            while(parentNodeObj.__proto__){
                parentNodeObj = parentNodeObj.__proto__;
                if (parentNodeObj.NAME !== undefined &&
                    global_allUserDefinedNodesList.includes(parentNodeObj.NAME)
                ){
                    global_allUserDefinedNodesList.push(nodeName);
                    break;  //jump out of while, ends traversing up otherwise it could be added multiple times to user defined list therefore more of its parents could be user defined nodes
                }
            }
        }
    }catch(e){
        console.log(e);
    }
}

/*****************************************************************************************************************************************
 *  Navigation show category or subcategory after click on it
 *      categoryName: 'all' = top level with all nodes visible
 *                    'parent' = go one level up
 *                    'category_<N>' = show only nodes in this category and its subcategories as menu items
 *  Tree is in GLOBAL_NAVIGATION_CATEGORY_TREE generated by PHP: {names: {category_N: name}, children: {root|category_N: [category_M, ...]}}
 *  Current position is stored as path from top (category can have more parents so path is remembered as user clicks).
 *****************************************************************************************************************************************/
var navigationCategoryPath = [];

function navigationFindCategoryPath(categoryName){
    //breadth first search from top level to find path to category
    let tree = GLOBAL_NAVIGATION_CATEGORY_TREE.children;
    let queue = [["root", []]];
    let visited = {};
    while (queue.length > 0){
        let [current, path] = queue.shift();
        if (visited[current]) continue;
        visited[current] = true;
        for (let child of (tree[current] || [])){
            if (child === categoryName) return path.concat([child]);
            queue.push([child, path.concat([child])]);
        }
    }
    return [categoryName];
}

function navigationCategoryNodesCount(categoryName){
    return $(`#navigation span.nodes_tab.${categoryName} > .palette_node_element`).length;
}

function navigationShowCategory(categoryName, emitter) {
    let tree = GLOBAL_NAVIGATION_CATEGORY_TREE;
    let currentCategory = navigationCategoryPath.length > 0 ? navigationCategoryPath[navigationCategoryPath.length-1] : "root";

    if (categoryName === "all" || categoryName === "root"){
        navigationCategoryPath = [];
    }else if (categoryName === "parent"){
        navigationCategoryPath.pop();
    }else if (navigationCategoryPath.includes(categoryName)){
        navigationCategoryPath = navigationCategoryPath.slice(0, navigationCategoryPath.indexOf(categoryName) + 1);
    }else if ((tree.children[currentCategory] || []).includes(categoryName)){
        navigationCategoryPath.push(categoryName);
    }else{
        navigationCategoryPath = navigationFindCategoryPath(categoryName);
    }
    currentCategory = navigationCategoryPath.length > 0 ? navigationCategoryPath[navigationCategoryPath.length-1] : "root";

    //nodes, search filter is reset when category changes
    $("#menu_node_search").val("");
    $(".palette_node_element").show();
    if (currentCategory === "root"){
        $('#navigation span.nodes_tab').show();
    }else{
        $('#navigation span.nodes_tab').hide();
        $(`#navigation span.nodes_tab.${currentCategory}`).show();
    }

    //breadcrumb: All nodes > category > subcategory, last one is current (not link)
    let menu = $("#nodeCategoryMenu");
    let breadcrumb = menu.find(".ncm_breadcrumb").empty();
    let crumbs = [["all", "All nodes"]].concat(navigationCategoryPath.map(c => [c, tree.names[c] || c]));
    crumbs.forEach(([key, name], index) => {
        if (index > 0) breadcrumb.append($("<span class='ncm_separator'>›</span>"));
        if (index === crumbs.length - 1){
            breadcrumb.append($("<span class='ncm_current'></span>").text(name));
        }else{
            breadcrumb.append($("<a href='#'></a>").text(name).on("click", (e) => { e.preventDefault(); navigationShowCategory(key); }));
        }
    });

    //up link to parent category
    if (navigationCategoryPath.length > 0){
        let parentName = navigationCategoryPath.length > 1 ? tree.names[navigationCategoryPath[navigationCategoryPath.length-2]] : "All nodes";
        menu.find(".ncm_up").text("↑ Up to " + parentName).show();
    }else{
        menu.find(".ncm_up").hide();
    }

    //subcategories of current category
    let list = menu.find(".ncm_list").empty();
    for (let child of (tree.children[currentCategory] || [])){
        let count = navigationCategoryNodesCount(child);
        let hasChildren = (tree.children[child] || []).length > 0;
        if (child === "category_0" && count === 0) continue;   //no uncategorized nodes, don't display 'Others'
        let item = $("<button type='button' class='ncm_item'></button>")
            .attr("title", child === "category_0" ? "Nodes without category" : "Show nodes in " + tree.names[child])
            .on("click", () => navigationShowCategory(child));
        item.append($("<span class='ncm_name'></span>").text(tree.names[child] || child));
        item.append($("<span class='ncm_count'></span>").text(count));
        if (hasChildren) item.append($("<span class='ncm_arrow'>›</span>"));
        list.append(item);
    }
    list.toggle(list.children().length > 0);

    //message when there is nothing directly in category
    let empty = menu.find(".ncm_empty");
    if (currentCategory !== "root" && navigationCategoryNodesCount(currentCategory) === 0){
        empty.text(list.children().length > 0 ? "No nodes directly here, choose subcategory." : "This category is empty.").show();
    }else{
        empty.hide();
    }
}

$(document).ready(() => navigationShowCategory("all"));

function menu_node_search_oninput(eventObj, emitterObj){
    let menuNodesFilterStr = emitterObj.value.trim().toLowerCase();

    //filter nodes when at least 3 letters are entered into text input, otherwise show all nodes (of currently displayed category)
    if (menuNodesFilterStr.length < 3){
        $(".palette_node_element").show();
        return;
    }

    let filteredNodeList = [];
    for (let menuNode of $(".palette_node_element")){
        //plain substring match (not regex) so characters like '.', '(' or '+' in search text don't break filtering
        if ((menuNode.dataset.label || "").toLowerCase().includes(menuNodesFilterStr)) filteredNodeList.push(menuNode);
    }

    $(".palette_node_element").hide();
    for (let menuNode of filteredNodeList) {
        // console.log(`--> menu node: ${menuNode.dataset.label}`);
        $(menuNode).show();
    }
}
</script>

</head>

<body id="container">

   <div id="content">
        <div id="toolbar"></div>
        <div id="canvas" style="width: 4500px; height: 4500px;"></div>
        <div id="canvas2" style="width: 1500px; height: 600px;"></div> <!-- Size of bottom window is defined in Application.js -->
   </div>

   <div id="navigation" class="">

       <input id="menu_node_search" type="text" placeholder="...some text..." oninput="menu_node_search_oninput(event, this)" />

       <!-- node category menu: breadcrumb (path to current category), up link, list of subcategories of current category -->
       <div id="nodeCategoryMenu">
           <div class="ncm_breadcrumb"></div>
           <a href="#" class="ncm_up" onclick="navigationShowCategory('parent', this); return false;"></a>
           <div class="ncm_list"></div>
           <div class="ncm_empty"></div>
       </div>

        <?php
        /*
         *  Map DB category id -> number used in css class "category_<number>" of span.nodes_tab (same order as nodes tabs are printed below)
         */
        $categoryIdToNumberForViewList = array();
        $k = 1;
        foreach (array_keys($nodesNamesWithCategories) as $categoryName) {
            if ($categoryName != "0"){
                $categoryId = $nodesNamesWithCategories[$categoryName][0]["categoryId"];
                $categoryIdToNumberForViewList[$categoryId] = $k;
                $k++;
            }
        }
        foreach ($emptyCategories as $category){
            $categoryIdToNumberForViewList[$category['id']] = $k;
            $k++;
        }

        /*
         *  Category tree for navigation menu: names and children lists, key "root" is top level
         */
        $navigationCategoryTree = array("names" => array("category_0" => "Others"), "children" => array("root" => array()));
        foreach ($categoryChildTree as $categoryId => $categoryProperties) {
            if (!array_key_exists($categoryId, $categoryIdToNumberForViewList)) continue;
            $categoryKey = "category_".$categoryIdToNumberForViewList[$categoryId];
            $navigationCategoryTree["names"][$categoryKey] = $categoryProperties["child_name"];
            foreach ($categoryProperties["parent_id"] as $categoryParentId) {
                $parentKey = ($categoryParentId !== null && array_key_exists($categoryParentId, $categoryIdToNumberForViewList)) ? "category_".$categoryIdToNumberForViewList[$categoryParentId] : "root";
                if (!array_key_exists($parentKey, $navigationCategoryTree["children"])) $navigationCategoryTree["children"][$parentKey] = array();
                if (!in_array($categoryKey, $navigationCategoryTree["children"][$parentKey])) array_push($navigationCategoryTree["children"][$parentKey], $categoryKey);
            }
        }
        array_push($navigationCategoryTree["children"]["root"], "category_0");   //nodes without category are at the end of top level
        ?>
        <script type="text/javascript">
            var GLOBAL_NAVIGATION_CATEGORY_TREE = <?= json_encode($navigationCategoryTree, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
        </script>

       <!-- user defined nodes menu place to insert -->
        <span class="nodes_tab category_0">
        <?php
        foreach ($nodesNamesWithCategories[0] as $nodeWithoutCategory){?>
            <div data-shape="<?php echo($nodeWithoutCategory['className']); ?>" data-label="<?php echo($nodeWithoutCategory['displayName']); ?>" class="palette_node_element draw2d_droppable"><?php echo($nodeWithoutCategory['displayName']); ?></div>
        <?php
        }?>
        </span>

        <?php
        $k = 1;
        foreach (array_keys($nodesNamesWithCategories) as $categoryName){
           if ($categoryName != "0"){
               echo("\t\t<span class='nodes_tab category_$k'>\n");
               foreach ($nodesNamesWithCategories[$categoryName] as $node){
                   echo("\t\t\t<div data-shape='".$node['className']."' data-label='".$node['displayName']."' class='palette_node_element draw2d_droppable'>".$node['displayName']."</div>\n");
               }
               echo("\t\t</span>\n\n");
               $k++;
           }
        }
        ?>

  </div>

   <div id="helperPane" style="width: 300px;">
       <div id="schematicBlockDocumentationCanvas" style="width=: 100px; height: 100px;"></div>
       <div id="schematicBlockDocumentation"></div><br />
       <div id="schematicErrors"></div>
       <div id="breakpointList"></div>
       <div id="variablesWatch"></div>
       <div id="debuggerPane"></div>
   </div>

   <!-- window with JSON representation of schematic -->
   <div id="json" style="display: none; overflow:auto;position:absolute; top:100px; right:10px; width:350; height:100;background:white;border:1px solid gray"></div>
   <div id="json2" style="display: none; overflow:auto;position:absolute; top:100px; left:220px; width:250; height:100;background:white;border:1px solid gray"></div>
   <div id="subnodeCanvasContainer" style="display: none;"/></div>
   <div id="clusterTypeDefinitionCanvasContainer" style="display: none;"/></div>

</body>
</html>

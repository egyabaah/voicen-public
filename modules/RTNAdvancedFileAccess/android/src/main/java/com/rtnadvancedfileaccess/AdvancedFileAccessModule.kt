package com.rtnadvancedfileaccess;

import android.Manifest.permission.READ_EXTERNAL_STORAGE
import android.Manifest.permission.WRITE_EXTERNAL_STORAGE
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.provider.Settings
import android.util.Log
import android.widget.Toast
import androidx.annotation.RequiresApi
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.ActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableNativeArray
import com.facebook.react.bridge.WritableNativeMap
import com.facebook.react.uimanager.IllegalViewOperationException
import kotlinx.coroutines.CoroutineScope
//import java.io.File
import java.util.Date
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import java.io.File
import java.util.LinkedList
import java.util.Queue


class AdvancedFileAccessModule(val reactContext: ReactApplicationContext) :
    NativeAdvancedFileAccessSpec(reactContext), ActivityEventListener {

    private val sdkVersionInt: Int = Build.VERSION.SDK_INT;
    private var permissionPromise: Promise? = null;
    private val imageDirectoryStrings = mutableListOf("image", "snapchat", "thumbs","pic", "photo", "dcim", "stories", "audio", "download", "movies", "voice", "recorder", "cover", "backup", "vid", "facebook", "instagram", "sticker", "gif", "link", "status", ".shared", "databases")
    private val mediaStorePdfURIs = mutableListOf<String>()


    override fun getName() = NAME



    @RequiresApi(Build.VERSION_CODES.KITKAT)
    fun getAllStorageLocations(): List<File> {
        val storageLocations = mutableListOf<File>()
        val storageDir = Environment.getExternalStorageDirectory()
        val storagePath = storageDir.absolutePath
        val extFileDirs = reactContext.getApplicationContext().getExternalFilesDirs(null)
        var suffixToStrip: String? = null

        for (nextFile in extFileDirs) {
            val nextPath = nextFile?.absolutePath
            if (nextPath != null && nextPath.startsWith(storagePath)) {
                suffixToStrip = nextPath.substring(storagePath.length)
                break
            }
        }

        suffixToStrip?.let { suffix ->
            for (nextFile in extFileDirs) {
                val nextPath = nextFile?.absolutePath
                nextPath?.let {
                    val stripIndex = nextPath.lastIndexOf(suffix)
                    if (stripIndex > -1) {
                        val path = File(nextPath.substring(0, stripIndex))
                        storageLocations.add(path)
                    }
                }
            }
        }

        if (storageLocations.isEmpty()) {
            storageLocations.add(storageDir)
        }

        return storageLocations
    }

    @RequiresApi(Build.VERSION_CODES.KITKAT)
    fun getAllDirectoryAndFiles(lastParsed: Long?, promise : Promise) {
        val storageState = Environment.getExternalStorageState();

        if (Environment.MEDIA_MOUNTED.equals(storageState) || Environment.MEDIA_MOUNTED_READ_ONLY.equals(
                storageState
            )
        ) {  // we can read the External Storage...

            try{

                val storageLocations = getAllStorageLocations()
                val directoryTreeArray = WritableNativeArray()
                val directoryList = WritableNativeArray()

                collectPdfFilesFromDirs(promise)

            }
            catch (e: Exception){
                promise.reject("GETDAF ERROR: ", e.message, e)

            }
        }else{
            promise.reject("STORAGE NOT READY", "2213")
        }
    }



    @RequiresApi(Build.VERSION_CODES.KITKAT)
    override fun getDirectoryAndFiles(lastParsed: String, promise: Promise) {
        val lastParsedLong = lastParsed.toLongOrNull()
        if (sdkVersionInt <= 19) {
            getAllDirectoryAndFiles(lastParsedLong, promise)
        } else {
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    getAllDirectoryAndFiles(lastParsedLong, promise)
                } catch (e: Exception) {
                    promise.reject("Error", e)
                }
            }
        }
    }

    @RequiresApi(Build.VERSION_CODES.KITKAT)
    private fun collectPdfFilesFromDirs(promise: Promise): List<File> {
        val pdfFiles = mutableListOf<File>()
        val jsonArray = WritableNativeArray()
        val rootDir = Environment.getExternalStorageDirectory()
        val rootDirs = getAllStorageLocations()

        val modified = true
        val queue: Queue<File> = LinkedList()
        for (dir in rootDirs){
            queue.add(dir)
        }

        while (queue.isNotEmpty()) {
            val currentDir = queue.poll()

            currentDir?.listFiles()?.forEach { file ->
//                Log.i("FILENAME", file.name)
                if (file.isDirectory) {
                    queue.add(file)
                } else if (file.extension.equals("pdf", ignoreCase = true) && !mediaStorePdfURIs.contains(file.absolutePath)) {
//                    val uri = Uri.fromFile(file)
//                    pdfFiles.add(file)
                    val item = WritableNativeMap()
                    item.putString("mimetype", "pdf")
//                    item.putString("dateadded", externalCursor.getString(2))
                    item.putString("datemodified", Date(file.lastModified()).toString())
                    item.putString("absolutePath", file.absolutePath)
                    item.putString("url", file.toURI().toURL().toString())
//                    item.putString("size", file.)
                    jsonArray.pushMap(item)
                }
            }
        }

        promise.resolve(jsonArray)
        return pdfFiles
    }



    @RequiresApi(Build.VERSION_CODES.KITKAT)
    override fun getFilesFromMediaStore(mimeType: String, promise: Promise) {
        if (sdkVersionInt <= 19) {
            innerGetFilesFromMediaStore(mimeType, promise)
        } else {
            CoroutineScope(Dispatchers.IO).launch {
                try {
                    innerGetFilesFromMediaStore(mimeType, promise)
                } catch (e: Exception) {
                    promise.reject("Error", e)
                }
            }
        }
    }

    @RequiresApi(Build.VERSION_CODES.HONEYCOMB)
    private fun innerGetFilesFromMediaStore(mimeType: String, promise: Promise) {
        val fileResolver = reactContext.getApplicationContext().getContentResolver()
        val externalUri = if (sdkVersionInt >= 29) {
            MediaStore.Files.getContentUri(MediaStore.VOLUME_EXTERNAL)
        } else {
            MediaStore.Files.getContentUri("external")
        }
        val internalUri = if (sdkVersionInt >= 29) {
            MediaStore.Files.getContentUri(MediaStore.VOLUME_INTERNAL)
        } else {
            MediaStore.Files.getContentUri("internal")
        }
        try {
            val jsonArray = WritableNativeArray()
            val projection = arrayOf(
                MediaStore.Files.FileColumns._ID,
                MediaStore.Files.FileColumns.MIME_TYPE,
                MediaStore.Files.FileColumns.DATE_ADDED,
                MediaStore.Files.FileColumns.DATE_MODIFIED,
                MediaStore.Files.FileColumns.DISPLAY_NAME,
                MediaStore.Files.FileColumns.DATA,
                MediaStore.Files.FileColumns.TITLE,
                MediaStore.Files.FileColumns.SIZE
            )
//      val mimeType = "application/pdf"
            var selection: String = ""
            if (mimeType != "") {
                selection = "${MediaStore.Files.FileColumns.MIME_TYPE} LIKE ('%$mimeType%')"
            } else {

                selection = "${MediaStore.Files.FileColumns.MIME_TYPE} LIKE '%/%'";

//            "${MediaStore.Files.FileColumns.MIME_TYPE} IN ('$mimeType')" +
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'application/vnd%'" + // .docx , .xlsx , .pptx .xls
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE '%application/msword'" + // .doc
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'application/mspowerpoint'" + // .ppt
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'text/plain'" + // .txt
//                    //  + " OR " + MediaStore.Files.FileColumns.MIME_TYPE + " LIKE '%/%'"   // all type of douments audio/vidoe/ evey thing
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'application/rtf'" + // wordpad
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'font/otf'" + // .otf
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'application/vnd.oasis.opendocument.spreadsheet'" + // .ods
//                    " OR ${MediaStore.Files.FileColumns.MIME_TYPE} LIKE 'application/vnd.oasis.opendocument.text'" // .otd
            }
            val orderBy = MediaStore.Files.FileColumns.DATE_ADDED
            val externalCursor =
                fileResolver.query(externalUri, projection, selection, null, orderBy)
            val internalCursor =
                fileResolver.query(internalUri, projection, selection, null, orderBy)

//      cursor?.use {
            if (externalCursor != null) {
                Log.e("Musica", selection)


                if (externalCursor.count > 0) {
                    Log.e("Musica", selection)
                    Log.e("Musica", externalCursor.count.toString())
                    externalCursor.moveToFirst()
                    do {
                        val item = WritableNativeMap()
                        item.putString("id", externalCursor.getString(0))
                        item.putString("mimetype", externalCursor.getString(1))
                        item.putString("dateadded", externalCursor.getString(2))
                        item.putString("datemodified", externalCursor.getString(3))
                        item.putString("displayname", externalCursor.getString(4))
                        item.putString("uri", externalCursor.getString(5))
                        item.putString("title", externalCursor.getString(6))
                        item.putString("size", externalCursor.getString(7))
                        jsonArray.pushMap(item)
                        mediaStorePdfURIs.add(externalCursor.getString(5))
//                        jsonArray.pu
                    } while (externalCursor.moveToNext())
                } else {
                    Log.e("Musica", externalCursor.count.toString())
                }
            }
//      }
            externalCursor?.close()
            if (internalCursor != null) {
                Log.e("Musica", selection)


                if (internalCursor.count > 0) {
                    Log.e("Musica", selection)
                    Log.e("Musica internal", internalCursor.count.toString())
                    internalCursor.moveToFirst()
                    do {
                        val item = WritableNativeMap()
                        item.putString("id", internalCursor.getString(0))
                        item.putString("mimetype", internalCursor.getString(1))
                        item.putString("dateadded", internalCursor.getString(2))
                        item.putString("datemodified", internalCursor.getString(3))
                        item.putString("displayname", internalCursor.getString(4))
                        item.putString("uri", internalCursor.getString(5))
                        item.putString("title", internalCursor.getString(6))
                        item.putString("size", internalCursor.getString(7))
                        jsonArray.pushMap(item)
                        mediaStorePdfURIs.add(internalCursor.getString(5))
                    } while (internalCursor.moveToNext())
                } else {
                    Log.e("Internal", internalCursor.count.toString())
                }
            }
            internalCursor?.close()

            promise.resolve(jsonArray)
        } catch (e: Exception) {
            promise.reject("CUSTOMMEDIASTORE ERROR:", e.message, e)
            Log.e("Musica", e.message, e)
        }
    }

    override fun getStorageVersion(promise: Promise) {
        val versionString = WritableNativeArray()
        versionString.pushString(getInternalStorageVersion())
        versionString.pushString(getExternalStorageVersion())
        promise.resolve(versionString)
    }

    fun getInternalStorageVersion(): String {
//        TODO("Get internal sstorage version")
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                return MediaStore.getVersion(
                    reactContext.getApplicationContext(),
                    MediaStore.VOLUME_INTERNAL
                )
            } else {
                return ("")
            }
        } catch (e: Exception) {
            return ("")
        }
    }

    fun getExternalStorageVersion(): String {
//        TODO("Get external sstorage version")
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                return (MediaStore.getVersion(
                    reactContext.getApplicationContext(),
                    MediaStore.VOLUME_EXTERNAL
                ))
            } else {
                return ("")
            }
        } catch (e: Exception) {
            return ("")
        }

    }

    override fun checkAndGrantStoragePermission(promise: Promise) {
        try {
            if (!checkStoragePermission()) {
                permissionPromise = promise
                requestPermission()
//        successCallback.invoke(false)
//        promise.resolve(false)
            } else {
//        successCallback.invoke(true)
                promise.resolve(true)
            }
        } catch (e: IllegalViewOperationException) {
            permissionPromise = null
            promise.reject("SPERMISSION ERROR:", e.message, e)
        }
    }

    override fun checkStoragePermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= 30) {
            Environment.isExternalStorageManager()
        } else {
            val result = ContextCompat.checkSelfPermission(
                reactContext.getApplicationContext(),
                READ_EXTERNAL_STORAGE
            )
            val result1 = ContextCompat.checkSelfPermission(
                reactContext.getApplicationContext(),
                WRITE_EXTERNAL_STORAGE
            )
            result == PackageManager.PERMISSION_GRANTED && result1 == PackageManager.PERMISSION_GRANTED
        }
    }

    private fun requestPermission() {
        if (Build.VERSION.SDK_INT >= 30) {
            try {
                val intent = Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION)
                intent.addCategory(Intent.CATEGORY_DEFAULT)
                intent.data =
                    Uri.parse("package:" + reactContext.getApplicationContext().packageName)
                getCurrentActivity()?.startActivityForResult(intent, 2296)
            } catch (e: Exception) {
                val intent = Intent()
                intent.action = Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION
                getCurrentActivity()?.startActivityForResult(intent, 2296)
            }
        } else {
            // Below android 11
//            getCurrentActivity()?.let {
//                ActivityCompat.requestPermissions(
//                    it,
//                    arrayOf(WRITE_EXTERNAL_STORAGE),
//                    100
//                )
//            }
//            requestPermissionLauncher.launch(WRITE_EXTERNAL_STORAGE)
        }
    }

//    val requestPermissionLauncher = registerForActivityResult(
//        ActivityResultContracts.RequestPermission()
//    ) { isGranted ->
//        Log.i("Permission: ", "300")
//
//        if (isGranted) {
//            // PERMISSION GRANTED
//        } else {
//            // PERMISSION NOT GRANTED
//        }
//    }

//    override fun onRequestPermissionsResult(
//        requestCode: Int,
//        permission: Array<out String>,
//        grantResults: IntArray
//    ) {
//        if (requestCode == 100) {
//            Log.i("Permission: ", "100")
//
//            // If request is cancelled, the result arrays are empty.
//            if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
//
//                // permission was granted, yay! Do the
//                // contacts-related task you need to do.
//                permissionPromise?.resolve(true)
//            } else {
//
//                // permission denied, boo! Disable the
//                // functionality that depends on this permission.
//                permissionPromise?.resolve(false)
//                Toast.makeText(
//                    reactContext.getApplicationContext(),
//                    "Permission denied to read your External storage",
//                    Toast.LENGTH_SHORT
//                ).show();
//            }
//            permissionPromise = null
//        }
//
//    }

    override fun onActivityResult(
        activity: Activity,
        requestCode: Int,
        resultCode: Int,
        data: Intent?
    ) {
        Log.i("Permission: ", "100")

        if (requestCode == 2296) {
            if (Build.VERSION.SDK_INT >= 30) {
                if (Environment.isExternalStorageManager()) {
                    permissionPromise?.resolve(true)
                    Toast.makeText(
                        reactContext.getApplicationContext(),
                        "Access granted",
                        Toast.LENGTH_SHORT
                    ).show()
                } else {
                    permissionPromise?.resolve(false)
                    Toast.makeText(
                        reactContext.getApplicationContext(),
                        "Access not granted",
                        Toast.LENGTH_SHORT
                    ).show()
                }
                permissionPromise = null
            }
        }
    }

    override fun onNewIntent(p0: Intent?) {
        TODO("Not yet implemented")
    }

    @RequiresApi(Build.VERSION_CODES.DONUT)
    override fun getDeviceModel(promise: Promise) {
        val manufacturer: String = Build.MANUFACTURER
        val model: String = Build.MODEL
        promise.resolve(manufacturer + model)
    }

    companion object {
        const val NAME = "RTNAdvancedFileAccess"
    }
}
package com.rtnadvancedfileaccess;

import com.facebook.react.TurboReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
//import com.facebook.react.module.model.ReacTurboModuleInfoProvider
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider

class AdvancedFileAccessPackage : TurboReactPackage() {
    override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? =
       if (name == AdvancedFileAccessModule.NAME) {
        AdvancedFileAccessModule(reactContext)
       } else {
         null
       }

     override fun getReactModuleInfoProvider() = ReactModuleInfoProvider {
       mapOf(
         AdvancedFileAccessModule.NAME to ReactModuleInfo(
           AdvancedFileAccessModule.NAME,
           AdvancedFileAccessModule.NAME,
           false, // canOverrideExistingModule
           false, // needsEagerInit
           true, // hasConstants
           false, // isCxxModule
           true // isTurboModule
         )
       )
     }
}
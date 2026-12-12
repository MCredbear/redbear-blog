---
title: 给序列号不是 8 位的联想拯救者手机 ( Lenovo Y70 ) 解锁 Bootloader
description: 那把序列号改成 8 位就好了
date: 2025-01-10
categories:
  - Programming
tags:
  - Android
---

# 给序列号不是 8 位的联想拯救者手机 ( Lenovo Y70 ) 解锁 Bootloader

_**岁月史书：** 笔者写这篇文章时已经是文章标注时间的将近 2 年后了，因此有些赛博内容已被时光掩埋。_

## 起因

朋友有一台吃灰的 Lenovo Y70，问我能不能给他解锁了刷个 Root。

## 折腾过程

### 更适合手机体制的 UI

首先我们打开联想官方的解锁网站 [https://m.zui.com/iunlock]。

![](./屏幕截图_20261212_154805.png){style="max-height:300px"}

2025 年了，国际大厂联想的网页居然还没用上响应式布局，即使调整页面缩放，UI 仍旧纹丝不动。无奈之下，笔者打开浏览器控制台启用响应式设计模式模拟手机 UI。

### 嘘つき、、、

![](./屏幕截图_20261212_155740.png){style="max-height:600px"}

这里的序列号只允许输入 8 位，而笔者手上这台机器的序列号是 `ZY22GX2Z3W` 有 10 位，按照说明只输入后 8 位 `22GX2Z3W` 后，会下载一个 `sn.img`。

然后按照联想官网的教程执行 `fastboot flash unlock sn.img`，就会喜提报错不能解锁。

### 非法控制计算机信息系统

经过一番搜索，笔者在 XDA 上找到一篇帖子 [https://xdaforums.com/t/lenovo-legion-y70-custom-roms-tested-and-working-gsis.4564839/page-10#post-89568757]，里面说通过 9008 EDL 模式修改 `fpinfo` 分区里的序列号，把 `ZY22GX2Z3W` 改成 `22GX2Z3W`。

连接进入 EDL 模式的手机需要加载一个 `.elf` 文件，这个文件在手机的固件包里。经过一翻上网冲浪，笔者找到了这个：

```sh
➜  HFirmware.com_L71091_CN_SECURE_USER_Q00041.0_S_ZUI_14.0.697_ST_221216_qpst ls
​ abl.elf                       gpt_backup1.bin    metadata.img           rawprogram2.xml                           super_5.img      userdata_9.img
​ aop_devcfg.mbn                gpt_backup2.bin    multi_image.mbn        rawprogram3.xml                           super_6.img      vbmeta.img
​ aop.mbn                       gpt_backup3.bin    multi_image_qti.mbn    rawprogram4.xml                           super_7.img      vbmeta_system.img
​ apdp.mbn                      gpt_backup4.bin    NON-HLOS.bin           rawprogram5.xml                           tools.fv         vendor_boot.img
​ boot.img                      gpt_backup5.bin    patch0.xml             rawprogram_unsparse0_retain_userdata.xml  tz.mbn           vm-bootsys_1.img
​ BTFM.bin                      gpt_main0.bin      patch1.xml             rawprogram_unsparse0.xml                  uefi.elf         vm-bootsys_2.img
​ contents_retain_userdata.xml  gpt_main1.bin      patch2.xml             rawprogram_unsparse4.xml                  uefi_sec.mbn     vm-bootsys_3.img
​ contents.xml                  gpt_main2.bin      patch3.xml             recovery.img                              userdata_10.img  vm-bootsys_4.img
​ cpucp.elf                     gpt_main3.bin      patch4.xml             rtice.mbn                                 userdata_1.img   vm-bootsys_5.img
​ devcfg.mbn                    gpt_main4.bin      patch5.xml             sec.dat                                   userdata_2.img   xbl_config.elf
​ dspso.bin                     gpt_main5.bin      persist.img            shrm.elf                                  userdata_3.img   XblRamdump.elf
​ dtbo.img                      hypvm.mbn          prog_firehose_ddr.elf  storsec.mbn                               userdata_4.img   xbl_s_devprg_ns.melf
​ elabel.img                    imagefv.elf        provision_ufs.xml      super_1.img                               userdata_5.img   xbl_s.melf
​ featenabler.mbn               keymint.mbn        qupv3fw.elf            super_2.img                               userdata_6.img   zeros_5sectors.bin
​ flash_local.xml               km41.mbn           qweslicstore.bin       super_3.img                               userdata_7.img
​ gpt_backup0.bin               logfs_ufs_8mb.bin  rawprogram1.xml        super_4.img                               userdata_8.img
```

*人生自古谁无死，不幸地， HFirmware.com 已经逝世，因此无法继续与恁互动。请搜索 __L71091_CN_SECURE_USER__。*

翻阅 `https://github.com/bkerler/edl` 仓库后，笔者下意识地以为 `prog_firehose_ddr.elf` 就是要加载的这个文件，然而并不是。

再次翻看上面那篇 XDA 帖子，正确的文件为 `xbl_s_devprg_ns.melf`。

通过 QPST 或 EDL 提取出 `fpinfo` 分区后，用十六进制编辑器打开分区文件，可以看到开头就是手机的序列号：

![](./屏幕截图_20261212_164810.png)

备份一下分区文件，然后修改序列号。

![](./屏幕截图_20261212_164958.png)

把改好的分区文件通过 QPST 或 EDL 再刷回手机里，然后就可以 `fastboot flash unlock sn.img` 了。解锁完了别忘记把备份的分区刷回去。

Root 的过程就略了，懂得都懂。

## 后记

这个手机在当了朋友一段时间的摩托车车机后还是被他挂闲鱼卖了，如果哪个幸运儿看到自己手机序列号和我这里一样还装了 Magisk 可以来对号入座一下。
